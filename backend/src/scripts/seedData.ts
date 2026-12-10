import bcrypt from 'bcryptjs';
import { AccountStatus, AlertSeverity, AssetCategory, TelemetrySourceMode, UserRole } from '../constants/enums';
import {
  AccessRequest,
  Alert,
  Asset,
  AuditLog,
  Building,
  CapacityRecord,
  CoolingEquipment,
  DataCenter,
  EnergyRecord,
  EnvironmentalReading,
  EnvironmentalSensor,
  Floor,
  Generator,
  IntegrationConfiguration,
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
  Server,
  SparePart,
  TelemetryRecord,
  UPS,
  User,
  VirtualMachine,
} from '../models';

export async function seedDatacoreData() {
  if ((await Organization.countDocuments()) > 0) return;

  const [vertexOrg, betaOrg] = await Promise.all([
    Organization.create({ name: 'Vertex Cloud DataCenters', code: 'VERTEX', city: 'Hyderabad', email: 'noc@vertexdc.demo' }),
    Organization.create({ name: 'Beta Edge Infrastructure', code: 'BETAEDGE', city: 'Chennai', email: 'ops@betaedge.demo' }),
  ]);

  const [dc1, dcBeta] = await Promise.all([
    DataCenter.create({ organizationId: vertexOrg._id, code: 'VTX-HYD1', name: 'Vertex Hyperscale HYD-01', city: 'Hyderabad', tierLevel: 'Tier-IV', powerCapacityKw: 4000, coolingCapacityKw: 2800 }),
    DataCenter.create({ organizationId: betaOrg._id, code: 'BETA-MAA1', name: 'Beta Coastal DC MAA-01', city: 'Chennai', tierLevel: 'Tier-III' }),
  ]);

  const hash = (pw: string) => bcrypt.hashSync(pw, 10);

  const users = await User.create([
    { fullName: 'Raghavendra Rao', email: 'superadmin@datacore.com', passwordHash: hash('SuperAdmin@123'), role: UserRole.SUPER_ADMIN, status: AccountStatus.ACTIVE },
    { organizationId: vertexOrg._id, dataCenterId: dc1._id, fullName: 'Anil Kapoor', email: 'dcmanager@datacore.com', passwordHash: hash('DcManager@123'), role: UserRole.DC_MANAGER, status: AccountStatus.ACTIVE },
    { organizationId: vertexOrg._id, dataCenterId: dc1._id, fullName: 'Deepika Sharma', email: 'infra@datacore.com', passwordHash: hash('Infra@123'), role: UserRole.INFRA_ENGINEER, status: AccountStatus.ACTIVE },
    { organizationId: vertexOrg._id, dataCenterId: dc1._id, fullName: 'Nikhil Verma', email: 'network@datacore.com', passwordHash: hash('Network@123'), role: UserRole.NETWORK_ADMIN, status: AccountStatus.ACTIVE },
    { organizationId: vertexOrg._id, dataCenterId: dc1._id, fullName: 'Sandeep Joshi', email: 'power@datacore.com', passwordHash: hash('Power@123'), role: UserRole.POWER_ENGINEER, status: AccountStatus.ACTIVE },
    { organizationId: vertexOrg._id, dataCenterId: dc1._id, fullName: 'Priya Menon', email: 'cooling@datacore.com', passwordHash: hash('Cooling@123'), role: UserRole.COOLING_ENGINEER, status: AccountStatus.ACTIVE },
    { organizationId: vertexOrg._id, dataCenterId: dc1._id, fullName: 'Capt. Vikram Gill', email: 'security@datacore.com', passwordHash: hash('Security@123'), role: UserRole.SECURITY_OFFICER, status: AccountStatus.ACTIVE },
    { organizationId: vertexOrg._id, dataCenterId: dc1._id, fullName: 'Mahesh Babu', email: 'tech@datacore.com', passwordHash: hash('Tech@123'), role: UserRole.OPS_TECHNICIAN, status: AccountStatus.ACTIVE },
    { organizationId: vertexOrg._id, dataCenterId: dc1._id, fullName: 'Swati Kulkarni', email: 'auditor@datacore.com', passwordHash: hash('Auditor@123'), role: UserRole.AUDITOR, status: AccountStatus.ACTIVE },
    { organizationId: betaOrg._id, dataCenterId: dcBeta._id, fullName: 'Beta Org DC Manager', email: 'betaadmin@datacore.com', passwordHash: hash('BetaAdmin@123'), role: UserRole.DC_MANAGER, status: AccountStatus.ACTIVE },
  ]);

  const [superAdmin, dcMgr, infraEng, netAdmin, , , , techUser] = users;

  const bld1 = await Building.create({ organizationId: vertexOrg._id, dataCenterId: dc1._id, name: 'Vertex Hall Campus A', code: 'BLD-A' });
  const flr1 = await Floor.create({ buildingId: bld1._id, floorNumber: 1, label: 'Data Hall Floor 1' });
  const room1 = await Room.create({ organizationId: vertexOrg._id, dataCenterId: dc1._id, floorId: flr1._id, name: 'Cold-Aisle Pod 1', tempThresholdC: 27, humidityThresholdPct: 65 });
  const roomBeta = await Room.create({ organizationId: betaOrg._id, dataCenterId: dcBeta._id, name: 'Beta Pod 1' });

  const rack1 = await Rack.create({ organizationId: vertexOrg._id, dataCenterId: dc1._id, roomId: room1._id, rackCode: 'VTX-RACK-01', totalUnitsU: 42, maxPowerKw: 12, currentPowerKw: 3.8, currentTempC: 23.6 });
  const rackBeta = await Rack.create({ organizationId: betaOrg._id, dataCenterId: dcBeta._id, roomId: roomBeta._id, rackCode: 'BETA-RACK-01', totalUnitsU: 42 });

  // Create 42U units for Vertex Rack 01 + 12U sample for Beta
  await RackUnit.insertMany(Array.from({ length: 42 }, (_, i) => ({ organizationId: vertexOrg._id, rackId: rack1._id, uPosition: i + 1, state: 'AVAILABLE' })));
  await RackUnit.insertMany(Array.from({ length: 12 }, (_, i) => ({ organizationId: betaOrg._id, rackId: rackBeta._id, uPosition: i + 1, state: 'AVAILABLE' })));

  const [srvAsset, swAsset, fwAsset, betaAsset] = await Asset.create([
    { organizationId: vertexOrg._id, dataCenterId: dc1._id, rackId: rack1._id, startUnitU: 1, heightUnitsU: 2, assetCode: 'VTX-SRV-001', qrPayload: 'DATACORE:VTX-SRV-001', name: 'Dell PowerEdge R760 Compute Node-01', category: AssetCategory.SERVER, manufacturer: 'Dell EMC', ipAddress: '10.10.1.11', ratedPowerWatts: 1200, assignedEngineerId: infraEng._id },
    { organizationId: vertexOrg._id, dataCenterId: dc1._id, rackId: rack1._id, startUnitU: 3, heightUnitsU: 2, assetCode: 'VTX-SW-001', qrPayload: 'DATACORE:VTX-SW-001', name: 'Cisco Nexus 9336C Spine Switch', category: AssetCategory.SWITCH, manufacturer: 'Cisco', ipAddress: '10.10.0.1', ratedPowerWatts: 850, assignedEngineerId: netAdmin._id },
    { organizationId: vertexOrg._id, dataCenterId: dc1._id, rackId: rack1._id, startUnitU: 5, heightUnitsU: 2, assetCode: 'VTX-FW-001', qrPayload: 'DATACORE:VTX-FW-001', name: 'Palo Alto PA-5410 Core Firewall', category: AssetCategory.FIREWALL, manufacturer: 'Palo Alto', ipAddress: '10.10.0.254', ratedPowerWatts: 950, assignedEngineerId: netAdmin._id },
    { organizationId: betaOrg._id, dataCenterId: dcBeta._id, rackId: rackBeta._id, startUnitU: 1, heightUnitsU: 2, assetCode: 'BETA-SRV-099', name: 'Beta Isolated Node', category: AssetCategory.SERVER },
  ]);

  await RackUnit.updateMany({ rackId: rack1._id, uPosition: { $in: [1, 2] } }, { state: 'OCCUPIED', assetId: srvAsset._id });
  await RackUnit.updateMany({ rackId: rack1._id, uPosition: { $in: [3, 4] } }, { state: 'OCCUPIED', assetId: swAsset._id });
  await RackUnit.updateMany({ rackId: rack1._id, uPosition: { $in: [5, 6] } }, { state: 'OCCUPIED', assetId: fwAsset._id });

  const srv = await Server.create({ organizationId: vertexOrg._id, assetId: srvAsset._id, cpuCores: 96, ramGb: 512, storageTb: 32, osName: 'Ubuntu 24.04 KVM Host' });
  await VirtualMachine.create({ organizationId: vertexOrg._id, hostServerId: srv._id, vmName: 'prod-k8s-worker-01', vCpus: 16, memoryGb: 64 });

  const [netSw, netFw] = await NetworkDevice.create([
    { organizationId: vertexOrg._id, dataCenterId: dc1._id, assetId: swAsset._id, hostname: 'hyd1-spine-01', deviceType: 'SWITCH', managementIp: '10.10.0.1', vlanIds: [100, 200, 300], bandwidthGbps: 400, utilizationPct: 48 },
    { organizationId: vertexOrg._id, dataCenterId: dc1._id, assetId: fwAsset._id, hostname: 'hyd1-fw-edge01', deviceType: 'FIREWALL', managementIp: '10.10.0.254', vlanIds: [100, 999], bandwidthGbps: 100, utilizationPct: 37 },
  ]);
  await NetworkConnection.create({ organizationId: vertexOrg._id, sourceDeviceId: netFw._id, targetDeviceId: netSw._id, linkSpeedGbps: 100, vlanTag: 100 });
  await IPAddress.create({ organizationId: vertexOrg._id, address: '10.10.1.11', subnet: '10.10.1.0/24', assignedToAssetId: srvAsset._id });

  await UPS.create({ organizationId: vertexOrg._id, dataCenterId: dc1._id, name: 'Eaton 93PM UPS-A1', batteryHealthPct: 97, loadPct: 54, runtimeMinutes: 52 });
  await Generator.create({ organizationId: vertexOrg._id, dataCenterId: dc1._id, name: 'Caterpillar 2000kVA DG-01', capacityKw: 2000, fuelLevelPct: 91 });
  await PDU.create({ organizationId: vertexOrg._id, rackId: rack1._id, name: 'APC Metered PDU-R01', maxKw: 12, activeLoadKw: 3.8 });
  await PowerReading.create({ organizationId: vertexOrg._id, dataCenterId: dc1._id, totalFacilityKw: 1420, itEquipmentKw: 1000, pueRatio: 1.42, sourceMode: TelemetrySourceMode.SIMULATED });
  await EnergyRecord.create({ organizationId: vertexOrg._id, dataCenterId: dc1._id, periodDate: '2026-12-09', totalFacilityKwh: 34080, itEquipmentKwh: 24000, coolingKwh: 10080, pue: 1.42, estimatedCostInr: 289680, estimatedCarbonKg: 24538, assumptionsNote: 'Tariff 8.5 INR/kWh; Carbon 0.72 kgCO2e/kWh (SIMULATED)' });

  await EnvironmentalSensor.create({ organizationId: vertexOrg._id, roomId: room1._id, sensorCode: 'ENV-POD1-T01' });
  await EnvironmentalReading.create({ organizationId: vertexOrg._id, dataCenterId: dc1._id, roomId: room1._id, temperatureC: 22.8, humidityPct: 48, airflowCfm: 1520, sourceMode: TelemetrySourceMode.SIMULATED });
  await CoolingEquipment.create({ organizationId: vertexOrg._id, dataCenterId: dc1._id, unitName: 'Liebherr CRAC-01', unitType: 'CRAC', setpointC: 20.5 });

  await TelemetryRecord.create({ organizationId: vertexOrg._id, dataCenterId: dc1._id, assetId: srvAsset._id, cpuPct: 46, memoryPct: 58, diskPct: 41, tempC: 24.5, networkMbps: 1250, sourceMode: TelemetrySourceMode.SIMULATED });
  await Alert.create({ organizationId: vertexOrg._id, dataCenterId: dc1._id, assetId: srvAsset._id, alertCode: 'DC-ALT-1001', alertType: 'INFO_BASELINE', title: 'Telemetry Simulator Initialized', description: 'Baseline node metrics active in SIMULATION mode', severity: AlertSeverity.INFO, status: 'ACKNOWLEDGED', assignedTechnicianId: techUser._id });

  await MaintenanceRequest.create({ organizationId: vertexOrg._id, dataCenterId: dc1._id, assetId: swAsset._id, title: 'Quarterly Fiber Optics Transceiver Check', maintenanceType: 'PREVENTIVE', status: 'SCHEDULED', requestedBy: infraEng._id, approvedBy: dcMgr._id, scheduledDate: '2026-12-18' });
  await SparePart.create({ organizationId: vertexOrg._id, sku: 'SFP-100G-LR4', name: '100G QSFP28 Optical Transceiver', availableQty: 14 });
  await CapacityRecord.create({ organizationId: vertexOrg._id, dataCenterId: dc1._id, rackUtilPct: 14, powerUtilPct: 35, estimatedDaysToThreshold: 110, isForecastEstimate: true });

  await AccessRequest.create({ organizationId: vertexOrg._id, dataCenterId: dc1._id, visitorName: 'Ramesh Vendor Eng', companyName: 'Dell Field Support', purpose: 'BIOS Firmware Inspection', requestedDate: '2026-12-12' });
  await IntegrationConfiguration.create({ organizationId: vertexOrg._id, adapterType: 'SNMP', isConfigured: false, endpoint: 'NOT_CONFIGURED' });
  await Notification.create({ userId: dcMgr._id, title: 'DCIM Platform Ready', message: 'Vertex Hyperscale HYD-01 monitoring online (Simulation Mode)', severity: 'INFO' });
  await AuditLog.create({ organizationId: vertexOrg._id, actorId: superAdmin._id, actorRole: UserRole.SUPER_ADMIN, action: 'PLATFORM_SEEDED', resource: 'Organization', details: `Seeded 38 DCIM collections cleanly (isolated ${betaAsset.assetCode})` });

  console.log('[DATACORE Seed] Seeded 9 roles, Vertex & Beta orgs, 42U interactive rack & DCIM telemetry.');
}
