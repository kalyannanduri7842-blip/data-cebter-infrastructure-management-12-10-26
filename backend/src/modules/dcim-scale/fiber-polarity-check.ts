export interface FiberPolarityCheckInput {
  otdrLossPassed: boolean;
  polarityVerified: boolean;
  overrideAuthorized?: boolean;
}

/**
 * Blocks carrier cross-connect closure without OTDR certification.
 */
export function verifyFiberPolarityCheck(input: FiberPolarityCheckInput): { cleared: boolean; blockers: string[] } {
  const blockers: string[] = [];
  if (!input.otdrLossPassed) blockers.push('FIBER_HIGH_LOSS');
  if (!input.polarityVerified) blockers.push('MPO_POLARITY_SWAPPED');
  if (blockers.length === 0) return { cleared: true, blockers: [] };
  return { cleared: Boolean(input.overrideAuthorized), blockers };
}
