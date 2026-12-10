import mongoose, { Schema } from 'mongoose';

export const EnergyRecord = mongoose.model(
  'EnergyRecord',
  new Schema(
    {
      organizationId: { type: Schema.Types.ObjectId, ref: 'Organization', required: true, index: true },
      dataCenterId: { type: Schema.Types.ObjectId, ref: 'DataCenter', required: true },
      periodDate: { type: String, required: true },
      totalFacilityKwh: { type: Number, required: true },
      itEquipmentKwh: { type: Number, required: true },
      coolingKwh: { type: Number, required: true },
      pue: { type: Number, required: true },
      estimatedCostInr: Number,
      estimatedCarbonKg: Number,
      assumptionsNote: String,
    },
    { timestamps: true }
  )
);

export const AccessRequest = mongoose.model(
  'AccessRequest',
  new Schema(
    {
      organizationId: { type: Schema.Types.ObjectId, ref: 'Organization', required: true, index: true },
      dataCenterId: { type: Schema.Types.ObjectId, ref: 'DataCenter', required: true },
      visitorName: { type: String, required: true },
      companyName: String,
      purpose: String,
      requestedDate: String,
      status: { type: String, enum: ['PENDING', 'APPROVED', 'DENIED', 'CHECKED_IN', 'EXITED'], default: 'PENDING' },
      reviewedBy: { type: Schema.Types.ObjectId, ref: 'User' },
    },
    { timestamps: true }
  )
);

export const Visitor = mongoose.model(
  'Visitor',
  new Schema({ organizationId: { type: Schema.Types.ObjectId, ref: 'Organization', required: true }, fullName: String, idBadgeCode: String, organization: String }, { timestamps: true })
);

export const AccessLog = mongoose.model(
  'AccessLog',
  new Schema({ organizationId: { type: Schema.Types.ObjectId, ref: 'Organization', required: true, index: true }, accessRequestId: { type: Schema.Types.ObjectId, ref: 'AccessRequest' }, badgeCode: String, action: { type: String, enum: ['ENTRY', 'EXIT', 'DENIED'] }, officerId: { type: Schema.Types.ObjectId, ref: 'User' }, controllerNote: { type: String, default: 'LOGGED_WITHOUT_PHYSICAL_DOOR_RELAY' } }, { timestamps: true })
);

export const Notification = mongoose.model(
  'Notification',
  new Schema({ userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true }, title: { type: String, required: true }, message: { type: String, required: true }, severity: String, isRead: { type: Boolean, default: false } }, { timestamps: true })
);

export const AuditLog = mongoose.model(
  'AuditLog',
  new Schema({ organizationId: { type: Schema.Types.ObjectId, ref: 'Organization', index: true }, actorId: { type: Schema.Types.ObjectId, ref: 'User' }, actorRole: String, action: { type: String, required: true }, resource: { type: String, required: true }, details: String }, { timestamps: true })
);

export const Report = mongoose.model(
  'Report',
  new Schema({ organizationId: { type: Schema.Types.ObjectId, ref: 'Organization', required: true }, reportType: String, generatedBy: { type: Schema.Types.ObjectId, ref: 'User' }, summary: Schema.Types.Mixed }, { timestamps: true })
);

export const IntegrationConfiguration = mongoose.model(
  'IntegrationConfiguration',
  new Schema({ organizationId: { type: Schema.Types.ObjectId, ref: 'Organization', required: true }, adapterType: { type: String, enum: ['MQTT', 'SNMP', 'SMTP', 'ACCESS_CONTROLLER'] }, isConfigured: { type: Boolean, default: false }, endpoint: String }, { timestamps: true })
);
