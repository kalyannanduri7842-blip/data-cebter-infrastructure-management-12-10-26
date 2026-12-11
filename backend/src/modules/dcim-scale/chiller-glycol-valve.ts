export interface ChillerGlycolValveInput {
  wetBulbEconomizerOk: boolean;
  glycolValvesSynced: boolean;
  overrideAuthorized?: boolean;
}

/**
 * Checks ambient wet-bulb and glycol loop valve before economizer switch.
 */
export function verifyChillerGlycolValve(input: ChillerGlycolValveInput): { cleared: boolean; blockers: string[] } {
  const blockers: string[] = [];
  if (!input.wetBulbEconomizerOk) blockers.push('AMBIENT_TOO_WARM');
  if (!input.glycolValvesSynced) blockers.push('VALVE_SYNC_FAULT');
  if (blockers.length === 0) return { cleared: true, blockers: [] };
  return { cleared: Boolean(input.overrideAuthorized), blockers };
}
