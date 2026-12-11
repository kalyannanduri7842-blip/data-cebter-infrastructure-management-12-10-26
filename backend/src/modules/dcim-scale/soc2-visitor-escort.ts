export interface Soc2VisitorEscortInput {
  ndaSigned: boolean;
  escortAssigned: boolean;
  overrideAuthorized?: boolean;
}

/**
 * Enforces signed NDA and badged escort prior to colocation floor entry.
 */
export function verifySoc2VisitorEscort(input: Soc2VisitorEscortInput): { cleared: boolean; blockers: string[] } {
  const blockers: string[] = [];
  if (!input.ndaSigned) blockers.push('NDA_MISSING');
  if (!input.escortAssigned) blockers.push('ESCORT_NOT_ASSIGNED');
  if (blockers.length === 0) return { cleared: true, blockers: [] };
  return { cleared: Boolean(input.overrideAuthorized), blockers };
}
