export interface SmartPduBranchLockInput {
  breakerRatedOk: boolean;
  phasesBalanced: boolean;
  overrideAuthorized?: boolean;
}

/**
 * Locks new cabinet handover if branch amps or phase skew exceeds spec.
 */
export function verifySmartPduBranchLock(input: SmartPduBranchLockInput): { cleared: boolean; blockers: string[] } {
  const blockers: string[] = [];
  if (!input.breakerRatedOk) blockers.push('BREAKER_UNDERSIZED');
  if (!input.phasesBalanced) blockers.push('PHASE_IMBALANCE');
  if (blockers.length === 0) return { cleared: true, blockers: [] };
  return { cleared: Boolean(input.overrideAuthorized), blockers };
}
