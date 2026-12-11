export interface MediaSanitizationGateInput {
  serialScanned: boolean;
  dualWitnessSigned: boolean;
  overrideAuthorized?: boolean;
}

/**
 * Prevents asset disposal close until serial scan and dual witness pass.
 */
export function verifyMediaSanitizationGate(input: MediaSanitizationGateInput): { cleared: boolean; blockers: string[] } {
  const blockers: string[] = [];
  if (!input.serialScanned) blockers.push('SERIAL_UNSCANNED');
  if (!input.dualWitnessSigned) blockers.push('WITNESS_SIGNOFF_PENDING');
  if (blockers.length === 0) return { cleared: true, blockers: [] };
  return { cleared: Boolean(input.overrideAuthorized), blockers };
}
