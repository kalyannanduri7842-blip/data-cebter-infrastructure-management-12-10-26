export interface CracVfdBypassLockInput {
  adjacentN1ThermalOk: boolean;
  vfdLockedOut: boolean;
  overrideAuthorized?: boolean;
}

/**
 * Prevents taking CRAC unit offline when adjacent row lacks N+1 headroom.
 */
export function verifyCracVfdBypassLock(input: CracVfdBypassLockInput): { cleared: boolean; blockers: string[] } {
  const blockers: string[] = [];
  if (!input.adjacentN1ThermalOk) blockers.push('INSUFFICIENT_COOLING_N1');
  if (!input.vfdLockedOut) blockers.push('VFD_NOT_ISOLATED');
  if (blockers.length === 0) return { cleared: true, blockers: [] };
  return { cleared: Boolean(input.overrideAuthorized), blockers };
}
