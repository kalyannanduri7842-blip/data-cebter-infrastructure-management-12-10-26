import bcrypt from 'bcryptjs';
import crypto from 'crypto';
import jwt from 'jsonwebtoken';
import { env } from '../config/env';
import { AccountStatus, AssetCategory, UserRole } from '../constants/enums';
import { recordAudit } from '../integrations/notificationService';
import { AuthContext } from '../middlewares/authMiddleware';
import {
  Asset,
  Building,
  DataCenter,
  Floor,
  IUser,
  NetworkDevice,
  Organization,
  Rack,
  RackUnit,
  Room,
  Server,
  User,
} from '../models';
import { BadRequestError, ConflictError, ForbiddenError, NotFoundError, UnauthorizedError } from '../utils/errors';

function signTokens(user: IUser) {
  const accessToken = jwt.sign(
    {
      sub: String(user._id),
      email: user.email,
      role: user.role,
      organizationId: user.organizationId ? String(user.organizationId) : undefined,
      dataCenterId: user.dataCenterId ? String(user.dataCenterId) : undefined,
    },
    env.jwtAccessSecret,
    { expiresIn: env.jwtAccessExpiresIn as jwt.SignOptions['expiresIn'] }
  );
  const refreshToken = jwt.sign(
    { sub: String(user._id), jti: crypto.randomUUID() },
    env.jwtRefreshSecret,
    { expiresIn: env.jwtRefreshExpiresIn as jwt.SignOptions['expiresIn'] }
  );
  return { accessToken, refreshToken };
}

export async function login(email: string, password: string) {
  const user = await User.findOne({ email: email.toLowerCase().trim() });
  if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
    throw new UnauthorizedError('Invalid email or password');
  }
  if (user.status !== AccountStatus.ACTIVE) throw new ForbiddenError('Account suspended');
  if (user.organizationId) {
    const org = await Organization.findById(user.organizationId);
    if (org && !org.isActive) throw new ForbiddenError('Organization account is suspended');
  }
  const tokens = signTokens(user);
  user.refreshTokens = [...user.refreshTokens.slice(-4), tokens.refreshToken];
  await user.save();

  await recordAudit({
    organizationId: user.organizationId ? String(user.organizationId) : undefined,
    actorId: String(user._id),
    actorRole: user.role,
    action: 'USER_LOGIN',
    resource: 'Auth',
    details: user.email,
  });

  return {
    accessToken: tokens.accessToken,
    refreshToken: tokens.refreshToken,
    user: { id: user._id, fullName: user.fullName, email: user.email, role: user.role, organizationId: user.organizationId, dataCenterId: user.dataCenterId },
  };
}

export async function refresh(refreshToken: string) {
  try {
    const d = jwt.verify(refreshToken, env.jwtRefreshSecret) as { sub: string };
    const user = await User.findById(d.sub);
    if (!user || !user.refreshTokens.includes(refreshToken)) throw new UnauthorizedError('Invalid refresh token');
    const next = signTokens(user);
    user.refreshTokens = [...user.refreshTokens.filter((t) => t !== refreshToken).slice(-4), next.refreshToken];
    await user.save();
    return { accessToken: next.accessToken, refreshToken: next.refreshToken, user: { id: user._id, fullName: user.fullName, email: user.email, role: user.role, organizationId: user.organizationId, dataCenterId: user.dataCenterId } };
  } catch {
    throw new UnauthorizedError('Expired refresh token');
  }
}

export async function createOrgWithDataCenter(
  actor: AuthContext,
  input: { orgName: string; code: string; city: string; dcName: string }
) {
  const codeUp = input.code.toUpperCase().trim();
  if (await Organization.findOne({ code: codeUp })) throw new ConflictError('Organization code exists');

  const org = await Organization.create({ name: input.orgName, code: codeUp, city: input.city });
  const dc = await DataCenter.create({ organizationId: org._id, code: `${codeUp}-DC1`, name: input.dcName, city: input.city });
  const bld = await Building.create({ organizationId: org._id, dataCenterId: dc._id, name: 'Core Hall Building 1', code: 'BLD-1' });
  const flr = await Floor.create({ buildingId: bld._id, floorNumber: 1, label: 'Level 1' });
  const room = await Room.create({ organizationId: org._id, dataCenterId: dc._id, floorId: flr._id, name: 'Hall A1' });
  const rack = await Rack.create({ organizationId: org._id, dataCenterId: dc._id, roomId: room._id, rackCode: 'RACK-A01', totalUnitsU: 42 });

  const units = Array.from({ length: 42 }, (_, idx) => ({ organizationId: org._id, rackId: rack._id, uPosition: idx + 1, state: 'AVAILABLE' }));
  await RackUnit.insertMany(units);

  await recordAudit({ organizationId: String(org._id), actorId: actor.id, actorRole: actor.role, action: 'ORG_DC_PROVISIONED', resource: 'Organization', details: org.name });
  return { org, dc, rack };
}

export async function mountAssetToRack(
  actor: AuthContext,
  input: { rackId: string; startUnitU: number; heightUnitsU?: number; name: string; category: AssetCategory; ipAddress?: string; ratedPowerWatts?: number }
) {
  const height = input.heightUnitsU || 2;
  const rack = await Rack.findById(input.rackId);
  if (!rack) throw new NotFoundError('Rack not found');
  if (actor.role !== UserRole.SUPER_ADMIN && String(rack.organizationId) !== actor.organizationId) {
    throw new ForbiddenError('Organization isolation: cannot mount assets into another tenant rack');
  }
  const endU = input.startUnitU + height - 1;
  if (input.startUnitU < 1 || endU > rack.totalUnitsU) {
    throw new BadRequestError(`Rack units U${input.startUnitU}..U${endU} exceed rack height (${rack.totalUnitsU}U)`);
  }

  const targetUnits = Array.from({ length: height }, (_, i) => input.startUnitU + i);
  const conflict = await RackUnit.findOne({ rackId: rack._id, uPosition: { $in: targetUnits }, state: { $ne: 'AVAILABLE' } });
  if (conflict) {
    throw new ConflictError(`Rack collision prevented: U${conflict.uPosition} on ${rack.rackCode} is already occupied`);
  }

  const assetCode = `DC-AST-${Date.now().toString().slice(-6)}`;
  const asset = await Asset.create({
    organizationId: rack.organizationId,
    dataCenterId: rack.dataCenterId,
    rackId: rack._id,
    startUnitU: input.startUnitU,
    heightUnitsU: height,
    assetCode,
    qrPayload: `DATACORE:${assetCode}`,
    name: input.name,
    category: input.category,
    ipAddress: input.ipAddress || '10.42.0.100',
    ratedPowerWatts: input.ratedPowerWatts || 650,
    assignedEngineerId: actor.id,
  });

  await RackUnit.updateMany({ rackId: rack._id, uPosition: { $in: targetUnits } }, { state: 'OCCUPIED', assetId: asset._id });
  rack.currentPowerKw = Math.round((rack.currentPowerKw + (input.ratedPowerWatts || 650) / 1000) * 100) / 100;
  await rack.save();

  if (input.category === AssetCategory.SERVER) {
    await Server.create({ organizationId: rack.organizationId, assetId: asset._id, cpuCores: 64, ramGb: 256, storageTb: 16, osName: 'Ubuntu Server 24.04 LTS' });
  } else if (input.category === AssetCategory.SWITCH || input.category === AssetCategory.ROUTER || input.category === AssetCategory.FIREWALL) {
    await NetworkDevice.create({ organizationId: rack.organizationId, dataCenterId: rack.dataCenterId, assetId: asset._id, hostname: input.name, deviceType: input.category, managementIp: input.ipAddress });
  }

  await recordAudit({ organizationId: String(rack.organizationId), actorId: actor.id, actorRole: actor.role, action: 'ASSET_MOUNTED', resource: 'RackUnit', details: `${assetCode} -> ${rack.rackCode} U${input.startUnitU}-U${endU}` });
  return asset;
}
