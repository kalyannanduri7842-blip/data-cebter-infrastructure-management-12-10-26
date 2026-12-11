import { verifyRaisedFloorSuction } from '../../modules/dcim-scale/raised-floor-suction';

describe('verifyRaisedFloorSuction', () => {
  it('blocks clearance when mandatory checks fail and permits explicit override', () => {
    const failed = verifyRaisedFloorSuction({ tilesBarricaded: false, plenumAlarmBypassed: true });
    expect(failed.cleared).toBe(false);
    expect(failed.blockers).toEqual(['OPEN_TILE_HAZARD']);

    expect(verifyRaisedFloorSuction({ tilesBarricaded: true, plenumAlarmBypassed: true })).toEqual({ cleared: true, blockers: [] });
    expect(verifyRaisedFloorSuction({ tilesBarricaded: false, plenumAlarmBypassed: false, overrideAuthorized: true }).cleared).toBe(true);
  });
});
