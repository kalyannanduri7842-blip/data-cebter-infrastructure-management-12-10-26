import mongoose, { Schema } from 'mongoose';
import { TelemetrySourceMode } from '../constants/enums';

export const NetworkDevice = mongoose.model(
  'NetworkDevice',
  new Schema(
    {
      organizationId: { type: Schema.Types.ObjectId, ref: 'Organization', required: true, index: true },
      dataCenterId: { type: Schema.Types.ObjectId, ref: 'DataCenter', required: true },
      assetId: { type: Schema.Types.ObjectId, ref: 'Asset' },
      hostname: { type: String, required: true },
      deviceType: { type: String, enum: ['SWITCH', 'ROUTER', 'FIREWALL', 'LOAD_BALANCER'], required: true },
      managementIp: String,
      vlanIds: [Number],
      bandwidthGbps: { type: Number, default: 100 },
      utilizationPct: { type: Number, default: 42 },
      status: { type: String, default: 'UP' },
    },
    { timestamps: true }
  )
);

export const NetworkConnection = mongoose.model(
  'NetworkConnection',
  new Schema({ organizationId: { type: Schema.Types.ObjectId, ref: 'Organization', required: true }, sourceDeviceId: { type: Schema.Types.ObjectId, ref: 'NetworkDevice', required: true }, targetDeviceId: { type: Schema.Types.ObjectId, ref: 'NetworkDevice', required: true }, linkSpeedGbps: Number, vlanTag: Number, status: { type: String, default: 'CONNECTED' } }, { timestamps: true })
);

export const IPAddress = mongoose.model(
  'IPAddress',
  new Schema({ organizationId: { type: Schema.Types.ObjectId, ref: 'Organization', required: true }, address: { type: String, required: true }, subnet: String, assignedToAssetId: { type: Schema.Types.ObjectId, ref: 'Asset' }, status: { type: String, default: 'ALLOCATED' } }, { timestamps: true })
);

export const PowerDevice = mongoose.model(
  'PowerDevice',
  new Schema({ organizationId: { type: Schema.Types.ObjectId, ref: 'Organization', required: true }, dataCenterId: { type: Schema.Types.ObjectId, ref: 'DataCenter', required: true }, name: { type: String, required: true }, deviceCategory: { type: String, enum: ['UPS', 'GENERATOR', 'PDU'], required: true }, capacityKw: Number, status: { type: String, default: 'ONLINE' } }, { timestamps: true })
);

export const UPS = mongoose.model(
  'UPS',
  new Schema({ organizationId: { type: Schema.Types.ObjectId, ref: 'Organization', required: true }, dataCenterId: { type: Schema.Types.ObjectId, ref: 'DataCenter', required: true }, name: String, batteryHealthPct: { type: Number, default: 96 }, loadPct: { type: Number, default: 58 }, runtimeMinutes: { type: Number, default: 45 }, status: { type: String, default: 'ONLINE' } }, { timestamps: true })
);

export const Generator = mongoose.model(
  'Generator',
  new Schema({ organizationId: { type: Schema.Types.ObjectId, ref: 'Organization', required: true }, dataCenterId: { type: Schema.Types.ObjectId, ref: 'DataCenter', required: true }, name: String, capacityKw: Number, fuelLevelPct: { type: Number, default: 88 }, status: { type: String, default: 'STANDBY_READY' } }, { timestamps: true })
);

export const PDU = mongoose.model(
  'PDU',
  new Schema({ organizationId: { type: Schema.Types.ObjectId, ref: 'Organization', required: true }, rackId: { type: Schema.Types.ObjectId, ref: 'Rack' }, name: String, maxKw: { type: Number, default: 12 }, activeLoadKw: { type: Number, default: 5.4 } }, { timestamps: true })
);

export const PowerReading = mongoose.model(
  'PowerReading',
  new Schema(
    {
      organizationId: { type: Schema.Types.ObjectId, ref: 'Organization', required: true, index: true },
      dataCenterId: { type: Schema.Types.ObjectId, ref: 'DataCenter', required: true },
      totalFacilityKw: { type: Number, required: true },
      itEquipmentKw: { type: Number, required: true },
      pueRatio: { type: Number, required: true },
      sourceMode: { type: String, enum: Object.values(TelemetrySourceMode), default: TelemetrySourceMode.SIMULATED },
      sourceName: { type: String, default: 'DCIM_SIMULATOR' },
      recordedAt: { type: Date, default: Date.now },
    },
    { timestamps: true }
  )
);

export const EnvironmentalSensor = mongoose.model(
  'EnvironmentalSensor',
  new Schema({ organizationId: { type: Schema.Types.ObjectId, ref: 'Organization', required: true }, roomId: { type: Schema.Types.ObjectId, ref: 'Room', required: true }, sensorCode: { type: String, required: true }, status: { type: String, default: 'ACTIVE' } }, { timestamps: true })
);

export const EnvironmentalReading = mongoose.model(
  'EnvironmentalReading',
  new Schema(
    {
      organizationId: { type: Schema.Types.ObjectId, ref: 'Organization', required: true, index: true },
      dataCenterId: { type: Schema.Types.ObjectId, ref: 'DataCenter', required: true },
      roomId: { type: Schema.Types.ObjectId, ref: 'Room', required: true },
      temperatureC: { type: Number, required: true },
      humidityPct: { type: Number, required: true },
      airflowCfm: { type: Number, default: 1450 },
      sourceMode: { type: String, enum: Object.values(TelemetrySourceMode), default: TelemetrySourceMode.SIMULATED },
      sourceName: { type: String, default: 'ENV_SIMULATOR' },
      recordedAt: { type: Date, default: Date.now },
    },
    { timestamps: true }
  )
);

export const CoolingEquipment = mongoose.model(
  'CoolingEquipment',
  new Schema({ organizationId: { type: Schema.Types.ObjectId, ref: 'Organization', required: true }, dataCenterId: { type: Schema.Types.ObjectId, ref: 'DataCenter', required: true }, unitName: String, unitType: { type: String, default: 'CRAC' }, setpointC: { type: Number, default: 21 }, status: { type: String, default: 'RUNNING' } }, { timestamps: true })
);
