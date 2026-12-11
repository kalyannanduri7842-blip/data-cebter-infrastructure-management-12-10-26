export interface BiometricMantrapGateInput {
  palmVeinMatched: boolean;
  singleOccupancyWeight: boolean;
  overrideAuthorized?: boolean;
}

/**
 * Blocks unescorted data-hall entry if biometric or weight fails.
 */
export function verifyBiometricMantrapGate(input: BiometricMantrapGateInput): { cleared: boolean; blockers: string[] } {
  const blockers: string[] = [];
  if (!input.palmVeinMatched) blockers.push('BIOMETRIC_FAIL');
  if (!input.singleOccupancyWeight) blockers.push('TAILGATE_DETECTED');
  if (blockers.length === 0) return { cleared: true, blockers: [] };
  return { cleared: Boolean(input.overrideAuthorized), blockers };
}
