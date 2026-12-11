export interface AssetDecommissionLockInput {
  pduOutletsOff: boolean;
  patchCablesRemoved: boolean;
  overrideAuthorized?: boolean;
}

/**
 * Blocks CMDB rack slot release while PDU outlets remain energized.
 */
export function verifyAssetDecommissionLock(input: AssetDecommissionLockInput): { cleared: boolean; blockers: string[] } {
  const blockers: string[] = [];
  if (!input.pduOutletsOff) blockers.push('OUTLETS_STILL_LIVE');
  if (!input.patchCablesRemoved) blockers.push('ORPHAN_PATCH_CABLES');
  if (blockers.length === 0) return { cleared: true, blockers: [] };
  return { cleared: Boolean(input.overrideAuthorized), blockers };
}
