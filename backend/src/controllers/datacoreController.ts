import { NextFunction, Request, Response } from 'express';
import { getDbMode } from '../config/database';
import { getCacheMode } from '../config/redis';
import { UserRole } from '../constants/enums';
import { getConnectorStatus, recordAudit } from '../integrations/notificationService';
import { orgScope } from '../middlewares/authMiddleware';
import {
  AccessLog,
  AccessRequest,
  Alert,
  Asset,
  AuditLog,
  CoolingEquipment,
  DataCenter,
  EnergyRecord,
  EnvironmentalReading,
  Generator,
  Incident,
  IPAddress,
  MaintenanceRequest,
  NetworkConnection,
  NetworkDevice,
  Notification,
  Organization,
  PDU,
  PowerReading,
  Rack,
  RackUnit,
  Room,
  TelemetryRecord,
  UPS,
  User,
} from '../models';
import * as authRackService from '../services/authRackAssetService';
import * as maintAccessService from '../services/maintAccessAnalyticsService';
import * as telPowerService from '../services/telemetryAlertPowerService';

export function health(_req: Request, res: Response) {
  res.json({
    success: true,
    service: 'DATACORE Enterprise DCIM API',
    databaseMode: getDbMode(),
    cacheMode: getCacheMode(),
    connectors: getConnectorStatus(),
  });
}

export async function login(req: Request, res: Response, next: NextFunction) {
  try { res.json({ success: true, data: await authRackService.login(req.body.email, req.body.password) }); } catch (e) { next(e); }
}
export async function refresh(req: Request, res: Response, next: NextFunction) {
  try { res.json({ success: true, data: await authRackService.refresh(req.body.refreshToken) }); } catch (e) { next(e); }
}

export async function provisionOrg(req: Request, res: Response, next: NextFunction) {
  try { res.status(201).json({ success: true, data: await authRackService.createOrgWithDataCenter(req.user!, req.body) }); } catch (e) { next(e); }
}

export async function getInfrastructureOverview(req: Request, res: Response, next: NextFunction) {
  try {
    const scope = orgScope(req.user!);
    const [dataCenters, rooms, racks, rackUnits, assets, telemetry] = await Promise.all([
      DataCenter.find(scope).lean(),
      Room.find(scope).lean(),
      Rack.find(scope).populate('roomId', 'name').lean(),
      RackUnit.find(scope).sort({ uPosition: 1 }).lean(),
      Asset.find(scope).populate('rackId', 'rackCode').sort({ createdAt: -1 }).lean(),
      TelemetryRecord.find(scope).populate('assetId', 'assetCode name').sort({ recordedAt: -1 }).limit(20).lean(),
    ]);
    res.json({ success: true, data: { dataCenters, rooms, racks, rackUnits, assets, telemetry } });
  } catch (e) { next(e); }
}

export async function mountAsset(req: Request, res: Response, next: NextFunction) {
  try { res.status(201).json({ success: true, data: await authRackService.mountAssetToRack(req.user!, req.body) }); } catch (e) { next(e); }
}

export async function pushTelemetry(req: Request, res: Response, next: NextFunction) {
  try { res.status(201).json({ success: true, data: await telPowerService.ingestTelemetry(req.user!, req.body) }); } catch (e) { next(e); }
}

export async function powerCoolingOverview(req: Request, res: Response, next: NextFunction) {
  try {
    const scope = orgScope(req.user!);
    const [ups, generators, pdus, powerReadings, coolingUnits, envReadings, energyRecords] = await Promise.all([
      UPS.find(scope).lean(),
      Generator.find(scope).lean(),
      PDU.find(scope).lean(),
      PowerReading.find(scope).sort({ recordedAt: -1 }).limit(15).lean(),
      CoolingEquipment.find(scope).lean(),
      EnvironmentalReading.find(scope).populate('roomId', 'name tempThresholdC').sort({ recordedAt: -1 }).limit(15).lean(),
      EnergyRecord.find(scope).sort({ createdAt: -1 }).limit(10).lean(),
    ]);
    res.json({ success: true, data: { ups, generators, pdus, powerReadings, coolingUnits, envReadings, energyRecords } });
  } catch (e) { next(e); }
}

export async function recordPower(req: Request, res: Response, next: NextFunction) {
  try { res.status(201).json({ success: true, data: await telPowerService.recordPowerAndPue(req.user!, req.body) }); } catch (e) { next(e); }
}
export async function recordEnvironment(req: Request, res: Response, next: NextFunction) {
  try { res.status(201).json({ success: true, data: await telPowerService.recordEnvironmentalReading(req.user!, req.body) }); } catch (e) { next(e); }
}

export async function networkTopology(req: Request, res: Response, next: NextFunction) {
  try {
    const scope = orgScope(req.user!);
    const [devices, connections, ips] = await Promise.all([
      NetworkDevice.find(scope).lean(),
      NetworkConnection.find(scope).populate('sourceDeviceId', 'hostname deviceType').populate('targetDeviceId', 'hostname deviceType').lean(),
      IPAddress.find(scope).lean(),
    ]);
    res.json({ success: true, data: { devices, connections, ips } });
  } catch (e) { next(e); }
}

export async function alertsAndMaintenance(req: Request, res: Response, next: NextFunction) {
  try {
    const scope = orgScope(req.user!);
    const [alerts, incidents, maintenanceRequests] = await Promise.all([
      Alert.find(scope).populate('assetId', 'assetCode name').sort({ createdAt: -1 }).lean(),
      Incident.find(scope).sort({ createdAt: -1 }).lean(),
      MaintenanceRequest.find(scope).populate('assetId', 'assetCode name').sort({ createdAt: -1 }).lean(),
    ]);
    res.json({ success: true, data: { alerts, incidents, maintenanceRequests } });
  } catch (e) { next(e); }
}

export async function updateAlert(req: Request, res: Response, next: NextFunction) {
  try { res.json({ success: true, data: await maintAccessService.updateAlertState(req.user!, String(req.params.id), req.body.status, req.body.resolutionNotes) }); } catch (e) { next(e); }
}

export async function createMaintenance(req: Request, res: Response, next: NextFunction) {
  try {
    const scope = orgScope(req.user!);
    const mr = await MaintenanceRequest.create({ ...scope, ...req.body, requestedBy: req.user!.id });
    res.status(201).json({ success: true, data: mr });
  } catch (e) { next(e); }
}

export async function updateMaintenance(req: Request, res: Response, next: NextFunction) {
  try { res.json({ success: true, data: await maintAccessService.updateMaintenance(req.user!, String(req.params.id), req.body.status, req.body.completionNotes) }); } catch (e) { next(e); }
}

export async function accessSecurityOverview(req: Request, res: Response, next: NextFunction) {
  try {
    const scope = orgScope(req.user!);
    const [requests, logs] = await Promise.all([
      AccessRequest.find(scope).populate('dataCenterId', 'name code').sort({ createdAt: -1 }).lean(),
      AccessLog.find(scope).sort({ createdAt: -1 }).limit(20).lean(),
    ]);
    res.json({ success: true, data: { requests, logs } });
  } catch (e) { next(e); }
}

export async function createAccessRequest(req: Request, res: Response, next: NextFunction) {
  try {
    const scope = orgScope(req.user!);
    const ar = await AccessRequest.create({ ...scope, ...req.body });
    res.status(201).json({ success: true, data: ar });
  } catch (e) { next(e); }
}

export async function reviewAccessRequest(req: Request, res: Response, next: NextFunction) {
  try { res.json({ success: true, data: await maintAccessService.reviewAccessRequest(req.user!, String(req.params.id), req.body.decision) }); } catch (e) { next(e); }
}

export async function analytics(req: Request, res: Response, next: NextFunction) {
  try { res.json({ success: true, data: await maintAccessService.getAnalytics(req.user!) }); } catch (e) { next(e); }
}

export async function exportReportCsv(req: Request, res: Response, next: NextFunction) {
  try {
    const scope = orgScope(req.user!);
    const assets = await Asset.find(scope).lean();
    const rows = ['AssetCode,Name,Category,IP,Status,Health,PowerWatts,RackUnit'];
    for (const a of assets) {
      rows.push(`${a.assetCode},"${a.name}",${a.category},${a.ipAddress || '-'},${a.operatingStatus},${a.healthStatus},${a.ratedPowerWatts},${a.startUnitU || 0}`);
    }
    await recordAudit({ organizationId: req.user!.organizationId, actorId: req.user!.id, actorRole: req.user!.role, action: 'CSV_REPORT_EXPORTED', resource: 'AssetInventory' });
    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', 'attachment; filename="datacore-assets.csv"');
    res.send(rows.join('\n'));
  } catch (e) { next(e); }
}

export async function auditAndGovernance(req: Request, res: Response, next: NextFunction) {
  try {
    const scope = orgScope(req.user!);
    const [orgs, users, auditLogs] = await Promise.all([
      req.user!.role === UserRole.SUPER_ADMIN ? Organization.find().lean() : Organization.find({ _id: req.user!.organizationId }).lean(),
      User.find(scope).select('-passwordHash -refreshTokens').populate('organizationId', 'name code').lean(),
      AuditLog.find(scope).sort({ createdAt: -1 }).limit(35).lean(),
    ]);
    res.json({ success: true, data: { orgs, users, auditLogs } });
  } catch (e) { next(e); }
}

export async function notifications(req: Request, res: Response, next: NextFunction) {
  try {
    if (req.method === 'POST') {
      await Notification.updateMany({ userId: req.user!.id, isRead: false }, { isRead: true });
      res.json({ success: true });
      return;
    }
    res.json({ success: true, data: await Notification.find({ userId: req.user!.id }).sort({ createdAt: -1 }).limit(20).lean() });
  } catch (e) { next(e); }
}
