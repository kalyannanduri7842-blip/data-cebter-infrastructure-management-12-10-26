export interface ServerRailWeightGateInput {
  floorWeightSafe: boolean;
  frontToBackAirflow: boolean;
  overrideAuthorized?: boolean;
}

/**
 * Blocks mounting heavy SAN chassis unless rails & aisle match.
 */
export function verifyServerRailWeightGate(input: ServerRailWeightGateInput): { cleared: boolean; blockers: string[] } {
  const blockers: string[] = [];
  if (!input.floorWeightSafe) blockers.push('FLOOR_LOAD_EXCEEDED');
  if (!input.frontToBackAirflow) blockers.push('REVERSE_AIRFLOW_CONFLICT');
  if (blockers.length === 0) return { cleared: true, blockers: [] };
  return { cleared: Boolean(input.overrideAuthorized), blockers };
}
