export interface MopRollbackSignoffInput {
  peerReviewedMop: boolean;
  rollbackTested: boolean;
  overrideAuthorized?: boolean;
}

/**
 * Blocks maintenance window execution without L2 engineering peer approval.
 */
export function verifyMopRollbackSignoff(input: MopRollbackSignoffInput): { cleared: boolean; blockers: string[] } {
  const blockers: string[] = [];
  if (!input.peerReviewedMop) blockers.push('UNREVIEWED_MOP');
  if (!input.rollbackTested) blockers.push('NO_ROLLBACK_PLAN');
  if (blockers.length === 0) return { cleared: true, blockers: [] };
  return { cleared: Boolean(input.overrideAuthorized), blockers };
}
