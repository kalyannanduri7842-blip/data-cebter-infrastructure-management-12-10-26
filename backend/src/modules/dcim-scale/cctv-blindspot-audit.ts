export interface CctvBlindspotAuditInput {
  socCameraCovered: boolean;
  cageGroundBonded: boolean;
  overrideAuthorized?: boolean;
}

/**
 * Blocks tenant cage lock handover until SOC verifies CCTV coverage.
 */
export function verifyCctvBlindspotAudit(input: CctvBlindspotAuditInput): { cleared: boolean; blockers: string[] } {
  const blockers: string[] = [];
  if (!input.socCameraCovered) blockers.push('CCTV_BLINDSPOT');
  if (!input.cageGroundBonded) blockers.push('CAGE_UNGROUNDED');
  if (blockers.length === 0) return { cleared: true, blockers: [] };
  return { cleared: Boolean(input.overrideAuthorized), blockers };
}
