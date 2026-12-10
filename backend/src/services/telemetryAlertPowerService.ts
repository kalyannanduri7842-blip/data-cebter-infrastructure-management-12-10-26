import { env } from '../config/env';
import { AlertSeverity, TelemetrySourceMode, UserRole } from '../constants/enums';
import { notifyUser, recordAudit } from '../integrations/notificationService';
import { AuthContext } from '../middlewares/authMiddleware';
import {
  Alert,
  Asset,
  DataCenter,
  EnergyRecord,
  EnvironmentalReading,
  Incident,
  PowerReading,
  Room,
  TelemetryRecord,
  User,
} from '../models';
import { emitSocket } from '../sockets/socketManager';
import { BadRequestError, ForbiddenError, NotFoundError } from '../utils/errors';

async function raiseDeduplicatedAlert(input: {
  organizationId: string;
  dataCenterId: string;
  assetId?: string;
  alertType: string;
  title: string;
  description: string;
  severity: AlertSeverity;
}) {
  const dedupeKey = `${input.dataCenterId}:${input.assetId || 'ROOM'}:${input.alertType}`;
  const existing = await Alert.findOne({ dedupeKey, status: { $in: ['OPEN', 'ACKNOWLEDGED'] } });
  if (existing) return { alert: existing, deduplicated: true };

  const alert = await Alert.create({
    ...input,
    alertCode: `DC-ALT-${Date.now().toString().slice(-6)}`,
    dedupeKey,
  });

  if (input.severity === AlertSeverity.CRITICAL || input.severity === AlertSeverity.HIGH) {
    await Incident.create({
      organizationId: input.organizationId,
      alertId: alert._id,
      dataCenterId: input.dataCenterId,
      title: input.title,
      severity: input.severity,
    });
  }

  const managers = await User.find({ organizationId: input.organizationId, role: { $in: [UserRole.DC_MANAGER, UserRole.INFRA_ENGINEER, UserRole.COOLING_ENGINEER, UserRole.POWER_ENGINEER] } }).select('_id');
  for (const m of managers) {
    await notifyUser({ userId: String(m._id), title: input.title, message: input.description, severity: input.severity });
  }

  emitSocket(`org:${input.organizationId}`, 'alert:new', alert);
  return { alert, deduplicated: false };
}

export async function ingestTelemetry(
  actor: AuthContext,
  input: { assetId: string; cpuPct: number; memoryPct: number; tempC: number; networkMbps?: number; sourceMode?: TelemetrySourceMode }
) {
  const asset = await Asset.findById(input.assetId);
  if (!asset) throw new NotFoundError('Asset not found');
  if (actor.role !== UserRole.SUPER_ADMIN && String(asset.organizationId) !== actor.organizationId) {
    throw new ForbiddenError('Organization isolation: cannot push telemetry for another tenant asset');
  }

  const mode = input.sourceMode || TelemetrySourceMode.SIMULATED;
  const rec = await TelemetryRecord.create({
    organizationId: asset.organizationId,
    dataCenterId: asset.dataCenterId,
    assetId: asset._id,
    cpuPct: input.cpuPct,
    memoryPct: input.memoryPct,
    tempC: input.tempC,
    networkMbps: input.networkMbps || 480,
    sourceMode: mode,
    sourceName: mode === TelemetrySourceMode.SIMULATED ? 'DCIM_TELEMETRY_SIMULATOR' : 'SNMP_MQTT_AGENT',
    recordedAt: new Date(),
  });

  emitSocket(`org:${String(asset.organizationId)}`, 'telemetry:update', rec);

  const generatedAlerts = [];
  if (input.cpuPct >= 88) {
    asset.healthStatus = 'WARNING';
    await asset.save();
    generatedAlerts.push(await raiseDeduplicatedAlert({
      organizationId: String(asset.organizationId),
      dataCenterId: String(asset.dataCenterId),
      assetId: String(asset._id),
      alertType: 'HIGH_CPU',
      title: `High CPU Utilization on ${asset.assetCode}`,
      description: `${asset.name} CPU reached ${input.cpuPct}% (threshold 88%) [${mode}]`,
      severity: AlertSeverity.HIGH,
    }));
  }
  if (input.tempC >= 32) {
    asset.healthStatus = 'CRITICAL';
    await asset.save();
    generatedAlerts.push(await raiseDeduplicatedAlert({
      organizationId: String(asset.organizationId),
      dataCenterId: String(asset.dataCenterId),
      assetId: String(asset._id),
      alertType: 'HIGH_TEMP',
      title: `Thermal Threshold Breach on ${asset.assetCode}`,
      description: `${asset.name} intake temp hit ${input.tempC}C (threshold 32C) [${mode}]`,
      severity: AlertSeverity.CRITICAL,
    }));
  }

  return { telemetry: rec, alerts: generatedAlerts };
}

export async function recordPowerAndPue(
  actor: AuthContext,
  input: { dataCenterId: string; totalFacilityKw: number; itEquipmentKw: number; sourceMode?: TelemetrySourceMode }
) {
  const dc = await DataCenter.findById(input.dataCenterId);
  if (!dc) throw new NotFoundError('Data center not found');
  if (input.itEquipmentKw <= 0 || input.totalFacilityKw < input.itEquipmentKw) {
    throw new BadRequestError('Total facility power must be positive and >= IT equipment power');
  }

  const pue = Math.round((input.totalFacilityKw / input.itEquipmentKw) * 100) / 100;
  const mode = input.sourceMode || TelemetrySourceMode.SIMULATED;

  const reading = await PowerReading.create({
    organizationId: dc.organizationId,
    dataCenterId: dc._id,
    totalFacilityKw: input.totalFacilityKw,
    itEquipmentKw: input.itEquipmentKw,
    pueRatio: pue,
    sourceMode: mode,
    sourceName: mode === TelemetrySourceMode.SIMULATED ? 'PDU_UPS_SIMULATOR' : 'SNMP_POWER_METER',
    recordedAt: new Date(),
  });

  const kwhTotal = input.totalFacilityKw * 24;
  const kwhIt = input.itEquipmentKw * 24;
  const coolingKwh = Math.max(0, kwhTotal - kwhIt);
  const energy = await EnergyRecord.create({
    organizationId: dc.organizationId,
    dataCenterId: dc._id,
    periodDate: new Date().toISOString().slice(0, 10),
    totalFacilityKwh: kwhTotal,
    itEquipmentKwh: kwhIt,
    coolingKwh,
    pue,
    estimatedCostInr: Math.round(kwhTotal * env.tariffInrPerKwh),
    estimatedCarbonKg: Math.round(kwhTotal * env.carbonKgPerKwh),
    assumptionsNote: `Tariff ${env.tariffInrPerKwh} INR/kWh; Grid emission factor ${env.carbonKgPerKwh} kgCO2e/kWh (${mode})`,
  });

  await recordAudit({ organizationId: String(dc.organizationId), actorId: actor.id, actorRole: actor.role, action: 'PUE_RECORDED', resource: 'PowerReading', details: `PUE=${pue}` });
  return { reading, energy };
}

export async function recordEnvironmentalReading(
  _actor: AuthContext,
  input: { roomId: string; temperatureC: number; humidityPct: number; sourceMode?: TelemetrySourceMode }
) {
  const room = await Room.findById(input.roomId);
  if (!room) throw new NotFoundError('Server room not found');
  const mode = input.sourceMode || TelemetrySourceMode.SIMULATED;

  const reading = await EnvironmentalReading.create({
    organizationId: room.organizationId,
    dataCenterId: room.dataCenterId,
    roomId: room._id,
    temperatureC: input.temperatureC,
    humidityPct: input.humidityPct,
    sourceMode: mode,
    recordedAt: new Date(),
  });

  let alertRes = null;
  if (input.temperatureC > room.tempThresholdC) {
    alertRes = await raiseDeduplicatedAlert({
      organizationId: String(room.organizationId),
      dataCenterId: String(room.dataCenterId),
      alertType: 'ROOM_HOTSPOT',
      title: `Server Hall Hotspot in ${room.name}`,
      description: `Temperature ${input.temperatureC}C exceeds room limit ${room.tempThresholdC}C [${mode}]`,
      severity: AlertSeverity.HIGH,
    });
  }
  return { reading, alert: alertRes };
}
