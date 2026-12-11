export interface RackDualFeedGateInput {
  feedAOnline: boolean;
  feedBOnline: boolean;
  overrideAuthorized?: boolean;
}

/**
 * Prevents single-point-of-failure server turnup without A+B feed check.
 */
export function verifyRackDualFeedGate(input: RackDualFeedGateInput): { cleared: boolean; blockers: string[] } {
  const blockers: string[] = [];
  if (!input.feedAOnline) blockers.push('FEED_A_DOWN');
  if (!input.feedBOnline) blockers.push('FEED_B_DOWN');
  if (blockers.length === 0) return { cleared: true, blockers: [] };
  return { cleared: Boolean(input.overrideAuthorized), blockers };
}
