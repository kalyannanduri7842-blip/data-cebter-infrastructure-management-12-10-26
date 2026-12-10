import { MaintenanceStatus, UserRole } from '../constants/enums';
import { recordAudit } from '../integrations/notificationService';
import { AuthContext, orgScope } from '../middlewares/authMiddleware';
import {
  AccessLog,
  AccessRequest,
  Alert,
  Asset,
  CapacityRecord,
  DataCenter,
  EnergyRecord,
  Incident,
  MaintenanceRequest,
  Organization,
  PowerReading,
  Rack,
  RackUnit,
  User,
} from '../models';
import { ForbiddenError, NotFoundError } from '../utils/errors';

export async function updateAlertState(actor: AuthContext, alertId: string, status: 'ACKNOWLEDGED' | 'RESOLVED', resolutionNotes?: string) {
  const alert = await Alert.findOne({ _id: alertId, ...orgScope(actor) });
  if (!alert) throw new NotFoundError('Alert not found in organization');
  alert.status = status;
  if (status === 'ACKNOWLEDGED') alert.assignedTechnicianId = actor.id as unknown as typeof alert.assignedTechnicianId;
  if (resolutionNotes) alert.resolutionNotes = resolutionNotes;
  await alert.save();

  if (status === 'RESOLVED') {
    await Incident.updateMany({ alertId: alert._id }, { status: 'RESOLVED', resolutionSummary: resolutionNotes || 'Resolved cleanly' });
  }
  await recordAudit({ organizationId: String(alert.organizationId), actorId: actor.id, actorRole: actor.role, action: `ALERT_${status}`, resource: 'Alert', details: alert.alertCode });
  return alert;
}

export async function updateMaintenance(actor: AuthContext, requestId: string, status: MaintenanceStatus, notes?: string) {
  const mr = await MaintenanceRequest.findOne({ _id: requestId, ...orgScope(actor) });
  if (!mr) throw new NotFoundError('Maintenance request not found');
  mr.status = status;
  if (status === MaintenanceStatus.APPROVED) mr.approvedBy = actor.id as unknown as typeof mr.approvedBy;
  if (status === MaintenanceStatus.IN_PROGRESS) mr.assignedTechnicianId = actor.id as unknown as typeof mr.assignedTechnicianId;
  if (notes) mr.completionNotes = notes;
  await mr.save();

  await recordAudit({ organizationId: String(mr.organizationId), actorId: actor.id, actorRole: actor.role, action: `MAINT_${status}`, resource: 'MaintenanceRequest', details: mr.title });
  return mr;
}

export async function reviewAccessRequest(actor: AuthContext, requestId: string, decision: 'APPROVED' | 'DENIED' | 'CHECKED_IN') {
  const ar = await AccessRequest.findOne({ _id: requestId, ...orgScope(actor) });
  if (!ar) throw new NotFoundError('Access request not found');
  ar.status = decision;
  ar.reviewedBy = actor.id as unknown as typeof ar.reviewedBy;
  await ar.save();

  await AccessLog.create({
    organizationId: ar.organizationId,
    accessRequestId: ar._id,
    badgeCode: `DC-VIS-${String(ar._id).slice(-5).toUpperCase()}`,
    action: decision === 'DENIED' ? 'DENIED' : 'ENTRY',
    officerId: actor.id,
    controllerNote: 'LOGGED_WITHOUT_PHYSICAL_DOOR_RELAY',
  });
  await recordAudit({ organizationId: String(ar.organizationId), actorId: actor.id, actorRole: actor.role, action: `ACCESS_${decision}`, resource: 'AccessRequest', details: ar.visitorName });
  return ar;
}

export async function getAnalytics(actor: AuthContext) {
  const scope = orgScope(actor);
  const [orgsCount, dcsCount, totalAssets, activeUsers, openAlerts, criticalAlerts, totalU, occupiedU, latestPower, energyDocs, openMaint] = await Promise.all([
    actor.role === UserRole.SUPER_ADMIN ? Organization.countDocuments() : Promise.resolve(1),
    DataCenter.countDocuments(scope),
    Asset.countDocuments(scope),
    User.countDocuments({ ...scope, status: 'ACTIVE' }),
    Alert.countDocuments({ ...scope, status: { $ne: 'RESOLVED' } }),
    Alert.countDocuments({ ...scope, severity: 'CRITICAL', status: { $ne: 'RESOLVED' } }),
    RackUnit.countDocuments(scope),
    RackUnit.countDocuments({ ...scope, state: 'OCCUPIED' }),
    PowerReading.find(scope).sort({ recordedAt: -1 }).limit(1).lean(),
    EnergyRecord.find(scope).sort({ createdAt: -1 }).limit(6).lean(),
    MaintenanceRequest.countDocuments({ ...scope, status: { $nin: ['COMPLETED', 'CANCELLED'] } }),
  ]);

  const rackUtilPct = totalU > 0 ? Math.round((occupiedU / totalU) * 100) : 0;
  const pue = latestPower[0]?.pueRatio || 1.42;

  return {
    kpis: {
      orgsCount,
      dcsCount,
      totalAssets,
      activeUsers,
      openAlerts,
      criticalAlerts,
      rackUtilPct,
      currentPue: pue,
      openMaintenance: openMaint,
      totalRackCount: await Rack.countDocuments(scope),
      capacityForecastDays: rackUtilPct > 85 ? 24 : 95,
      forecastNote: 'ESTIMATED_FORECAST based on current rack unit fill rate',
    },
    pueTrendSeries: energyDocs.length > 0
      ? energyDocs.slice().reverse().map((e) => ({ period: e.periodDate, pue: e.pue, facilityKwh: e.totalFacilityKwh, itKwh: e.itEquipmentKwh }))
      : [{ period: 'Baseline', pue: 1.42, facilityKwh: 14200, itKwh: 10000 }],
    capacityRecords: await CapacityRecord.find(scope).lean(),
  };
}
