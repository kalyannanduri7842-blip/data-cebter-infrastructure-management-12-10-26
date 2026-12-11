export interface ArcFlashSwitchgearInput {
  arcFlashPpeWorn: boolean;
  breakerLockedOut: boolean;
  overrideAuthorized?: boolean;
}

/**
 * Requires arc-flash suit and LOTO permit before racking HV breakers.
 */
export function verifyArcFlashSwitchgear(input: ArcFlashSwitchgearInput): { cleared: boolean; blockers: string[] } {
  const blockers: string[] = [];
  if (!input.arcFlashPpeWorn) blockers.push('ARC_PPE_MISSING');
  if (!input.breakerLockedOut) blockers.push('BREAKER_NOT_LOTO');
  if (blockers.length === 0) return { cleared: true, blockers: [] };
  return { cleared: Boolean(input.overrideAuthorized), blockers };
}
