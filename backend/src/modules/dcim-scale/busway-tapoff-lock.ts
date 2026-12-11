export interface BuswayTapoffLockInput {
  tapBoxLocked: boolean;
  irThermalZeroHotspot: boolean;
  overrideAuthorized?: boolean;
}

/**
 * Enforces mechanical twist-lock and IR scan before tenant energizing.
 */
export function verifyBuswayTapoffLock(input: BuswayTapoffLockInput): { cleared: boolean; blockers: string[] } {
  const blockers: string[] = [];
  if (!input.tapBoxLocked) blockers.push('TAPBOX_UNLOCKED');
  if (!input.irThermalZeroHotspot) blockers.push('BUSBAR_HOTSPOT');
  if (blockers.length === 0) return { cleared: true, blockers: [] };
  return { cleared: Boolean(input.overrideAuthorized), blockers };
}
