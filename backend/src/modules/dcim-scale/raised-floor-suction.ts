export interface RaisedFloorSuctionInput {
  tilesBarricaded: boolean;
  plenumAlarmBypassed: boolean;
  overrideAuthorized?: boolean;
}

/**
 * Enforces safety cones around open floor tiles during cabling pulls.
 */
export function verifyRaisedFloorSuction(input: RaisedFloorSuctionInput): { cleared: boolean; blockers: string[] } {
  const blockers: string[] = [];
  if (!input.tilesBarricaded) blockers.push('OPEN_TILE_HAZARD');
  if (!input.plenumAlarmBypassed) blockers.push('PLENUM_ALARM_RISK');
  if (blockers.length === 0) return { cleared: true, blockers: [] };
  return { cleared: Boolean(input.overrideAuthorized), blockers };
}
