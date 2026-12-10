import mongoose, { Schema } from 'mongoose';
import { AlertSeverity, MaintenanceStatus, TelemetrySourceMode } from '../constants/enums';

export const TelemetryRecord = mongoose.model(
  'TelemetryRecord',
  new Schema(
    {
      organizationId: { type: Schema.Types.ObjectId, ref: 'Organization', required: true, index: true },
      dataCenterId: { type: Schema.Types.ObjectId, ref: 'DataCenter', required: true, index: true },
      assetId: { type: Schema.Types.ObjectId, ref: 'Asset', required: true, index: true },
      cpuPct: { type: Number, required: true },
      memoryPct: { type: Number, required: true },
      diskPct: { type: Number, default: 48 },
      tempC: { type: Number, required: true },
      networkMbps: { type: Number, default: 420 },
      latencyMs: { type: Number, default: 2.1 },
      sourceMode: { type: String, enum: Object.values(TelemetrySourceMode), default: TelemetrySourceMode.SIMULATED },
      sourceName: { type: String, default: 'SERVER_AGENT_SIMULATOR' },
      recordedAt: { type: Date, default: Date.now, index: true },
    },
    { timestamps: true }
  )
);

export const Alert = mongoose.model(
  'Alert',
  new Schema(
    {
      organizationId: { type: Schema.Types.ObjectId, ref: 'Organization', required: true, index: true },
      dataCenterId: { type: Schema.Types.ObjectId, ref: 'DataCenter', required: true },
      assetId: { type: Schema.Types.ObjectId, ref: 'Asset' },
      alertCode: { type: String, required: true },
      alertType: { type: String, required: true },
      title: { type: String, required: true },
      description: String,
      severity: { type: String, enum: Object.values(AlertSeverity), required: true },
      status: { type: String, enum: ['OPEN', 'ACKNOWLEDGED', 'RESOLVED'], default: 'OPEN', index: true },
      assignedTechnicianId: { type: Schema.Types.ObjectId, ref: 'User' },
      dedupeKey: { type: String, index: true },
      resolutionNotes: String,
    },
    { timestamps: true }
  )
);

export const Incident = mongoose.model(
  'Incident',
  new Schema(
    {
      organizationId: { type: Schema.Types.ObjectId, ref: 'Organization', required: true, index: true },
      alertId: { type: Schema.Types.ObjectId, ref: 'Alert' },
      dataCenterId: { type: Schema.Types.ObjectId, ref: 'DataCenter', required: true },
      title: { type: String, required: true },
      severity: { type: String, enum: Object.values(AlertSeverity), default: AlertSeverity.HIGH },
      status: { type: String, enum: ['OPEN', 'INVESTIGATING', 'RESOLVED'], default: 'OPEN' },
      assignedTo: { type: Schema.Types.ObjectId, ref: 'User' },
      resolutionSummary: String,
    },
    { timestamps: true }
  )
);

export const MaintenanceRequest = mongoose.model(
  'MaintenanceRequest',
  new Schema(
    {
      organizationId: { type: Schema.Types.ObjectId, ref: 'Organization', required: true, index: true },
      dataCenterId: { type: Schema.Types.ObjectId, ref: 'DataCenter', required: true },
      assetId: { type: Schema.Types.ObjectId, ref: 'Asset' },
      title: { type: String, required: true },
      maintenanceType: { type: String, enum: ['PREVENTIVE', 'CORRECTIVE'], default: 'PREVENTIVE' },
      status: { type: String, enum: Object.values(MaintenanceStatus), default: MaintenanceStatus.REQUESTED },
      requestedBy: { type: Schema.Types.ObjectId, ref: 'User' },
      approvedBy: { type: Schema.Types.ObjectId, ref: 'User' },
      assignedTechnicianId: { type: Schema.Types.ObjectId, ref: 'User' },
      scheduledDate: String,
      completionNotes: String,
    },
    { timestamps: true }
  )
);

export const MaintenanceTask = mongoose.model(
  'MaintenanceTask',
  new Schema({ requestId: { type: Schema.Types.ObjectId, ref: 'MaintenanceRequest', required: true }, checklistItem: String, completed: { type: Boolean, default: false } }, { timestamps: true })
);

export const MaintenanceSchedule = mongoose.model(
  'MaintenanceSchedule',
  new Schema({ organizationId: { type: Schema.Types.ObjectId, ref: 'Organization', required: true }, title: String, cadenceDays: Number, nextRunDate: String }, { timestamps: true })
);

export const SparePart = mongoose.model(
  'SparePart',
  new Schema({ organizationId: { type: Schema.Types.ObjectId, ref: 'Organization', required: true }, sku: String, name: String, availableQty: { type: Number, default: 10 } }, { timestamps: true })
);

export const CapacityRecord = mongoose.model(
  'CapacityRecord',
  new Schema({ organizationId: { type: Schema.Types.ObjectId, ref: 'Organization', required: true }, dataCenterId: { type: Schema.Types.ObjectId, ref: 'DataCenter', required: true }, rackUtilPct: Number, powerUtilPct: Number, estimatedDaysToThreshold: Number, isForecastEstimate: { type: Boolean, default: true } }, { timestamps: true })
);
