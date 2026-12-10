import mongoose, { Document, Schema } from 'mongoose';
import { AccountStatus, AssetCategory, UserRole } from '../constants/enums';

export interface IUser extends Document {
  organizationId?: mongoose.Types.ObjectId;
  dataCenterId?: mongoose.Types.ObjectId;
  fullName: string;
  email: string;
  phone?: string;
  passwordHash: string;
  role: UserRole;
  status: AccountStatus;
  refreshTokens: string[];
}

export const User = mongoose.model<IUser>(
  'User',
  new Schema<IUser>(
    {
      organizationId: { type: Schema.Types.ObjectId, ref: 'Organization', index: true },
      dataCenterId: { type: Schema.Types.ObjectId, ref: 'DataCenter', index: true },
      fullName: { type: String, required: true, trim: true },
      email: { type: String, required: true, unique: true, lowercase: true, trim: true },
      phone: String,
      passwordHash: { type: String, required: true },
      role: { type: String, enum: Object.values(UserRole), required: true, index: true },
      status: { type: String, enum: Object.values(AccountStatus), default: AccountStatus.ACTIVE },
      refreshTokens: { type: [String], default: [] },
    },
    { timestamps: true }
  )
);

export const Organization = mongoose.model(
  'Organization',
  new Schema(
    {
      name: { type: String, required: true },
      code: { type: String, required: true, unique: true, uppercase: true },
      industry: { type: String, default: 'Cloud & Colocation' },
      city: String,
      email: String,
      isActive: { type: Boolean, default: true },
    },
    { timestamps: true }
  )
);

export const DataCenter = mongoose.model(
  'DataCenter',
  new Schema(
    {
      organizationId: { type: Schema.Types.ObjectId, ref: 'Organization', required: true, index: true },
      code: { type: String, required: true, uppercase: true },
      name: { type: String, required: true },
      city: { type: String, required: true },
      tierLevel: { type: String, default: 'Tier-III' },
      powerCapacityKw: { type: Number, default: 2500 },
      coolingCapacityKw: { type: Number, default: 1800 },
      status: { type: String, enum: ['ONLINE', 'MAINTENANCE', 'OFFLINE'], default: 'ONLINE' },
    },
    { timestamps: true }
  )
);

export const Building = mongoose.model(
  'Building',
  new Schema({ organizationId: { type: Schema.Types.ObjectId, ref: 'Organization', required: true }, dataCenterId: { type: Schema.Types.ObjectId, ref: 'DataCenter', required: true, index: true }, name: { type: String, required: true }, code: String }, { timestamps: true })
);

export const Floor = mongoose.model(
  'Floor',
  new Schema({ buildingId: { type: Schema.Types.ObjectId, ref: 'Building', required: true }, floorNumber: { type: Number, required: true }, label: String }, { timestamps: true })
);

export const Room = mongoose.model(
  'Room',
  new Schema(
    {
      organizationId: { type: Schema.Types.ObjectId, ref: 'Organization', required: true, index: true },
      dataCenterId: { type: Schema.Types.ObjectId, ref: 'DataCenter', required: true, index: true },
      floorId: { type: Schema.Types.ObjectId, ref: 'Floor' },
      name: { type: String, required: true },
      roomType: { type: String, default: 'SERVER_HALL' },
      tempThresholdC: { type: Number, default: 27 },
      humidityThresholdPct: { type: Number, default: 65 },
    },
    { timestamps: true }
  )
);

export const Rack = mongoose.model(
  'Rack',
  new Schema(
    {
      organizationId: { type: Schema.Types.ObjectId, ref: 'Organization', required: true, index: true },
      dataCenterId: { type: Schema.Types.ObjectId, ref: 'DataCenter', required: true, index: true },
      roomId: { type: Schema.Types.ObjectId, ref: 'Room', required: true },
      rackCode: { type: String, required: true },
      totalUnitsU: { type: Number, default: 42 },
      maxPowerKw: { type: Number, default: 12 },
      currentPowerKw: { type: Number, default: 0 },
      currentTempC: { type: Number, default: 23.4 },
    },
    { timestamps: true }
  )
);

export const RackUnit = mongoose.model(
  'RackUnit',
  new Schema(
    {
      organizationId: { type: Schema.Types.ObjectId, ref: 'Organization', required: true, index: true },
      rackId: { type: Schema.Types.ObjectId, ref: 'Rack', required: true, index: true },
      uPosition: { type: Number, required: true, min: 1, max: 48 },
      assetId: { type: Schema.Types.ObjectId, ref: 'Asset' },
      state: { type: String, enum: ['AVAILABLE', 'RESERVED', 'OCCUPIED'], default: 'AVAILABLE' },
    },
    { timestamps: true }
  )
);

export const Asset = mongoose.model(
  'Asset',
  new Schema(
    {
      organizationId: { type: Schema.Types.ObjectId, ref: 'Organization', required: true, index: true },
      dataCenterId: { type: Schema.Types.ObjectId, ref: 'DataCenter', required: true, index: true },
      rackId: { type: Schema.Types.ObjectId, ref: 'Rack' },
      startUnitU: Number,
      heightUnitsU: { type: Number, default: 2 },
      assetCode: { type: String, required: true, unique: true },
      qrPayload: String,
      name: { type: String, required: true },
      category: { type: String, enum: Object.values(AssetCategory), required: true },
      manufacturer: { type: String, default: 'Dell / HPE' },
      modelName: String,
      serialNumber: String,
      ipAddress: String,
      ratedPowerWatts: { type: Number, default: 650 },
      operatingStatus: { type: String, enum: ['RUNNING', 'MAINTENANCE', 'RETIRED', 'OFFLINE'], default: 'RUNNING' },
      healthStatus: { type: String, enum: ['HEALTHY', 'WARNING', 'CRITICAL'], default: 'HEALTHY' },
      assignedEngineerId: { type: Schema.Types.ObjectId, ref: 'User' },
    },
    { timestamps: true }
  )
);

export const Server = mongoose.model(
  'Server',
  new Schema({ organizationId: { type: Schema.Types.ObjectId, ref: 'Organization', required: true }, assetId: { type: Schema.Types.ObjectId, ref: 'Asset', required: true }, cpuCores: Number, ramGb: Number, storageTb: Number, osName: String }, { timestamps: true })
);

export const VirtualMachine = mongoose.model(
  'VirtualMachine',
  new Schema({ organizationId: { type: Schema.Types.ObjectId, ref: 'Organization', required: true }, hostServerId: { type: Schema.Types.ObjectId, ref: 'Server' }, vmName: { type: String, required: true }, vCpus: Number, memoryGb: Number, status: { type: String, default: 'RUNNING' } }, { timestamps: true })
);
