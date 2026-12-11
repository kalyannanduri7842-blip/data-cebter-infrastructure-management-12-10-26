import { verifyServerRailWeightGate } from '../../modules/dcim-scale/server-rail-weight-gate';

describe('verifyServerRailWeightGate', () => {
  it('blocks clearance when mandatory checks fail and permits explicit override', () => {
    const failed = verifyServerRailWeightGate({ floorWeightSafe: false, frontToBackAirflow: true });
    expect(failed.cleared).toBe(false);
    expect(failed.blockers).toEqual(['FLOOR_LOAD_EXCEEDED']);

    expect(verifyServerRailWeightGate({ floorWeightSafe: true, frontToBackAirflow: true })).toEqual({ cleared: true, blockers: [] });
    expect(verifyServerRailWeightGate({ floorWeightSafe: false, frontToBackAirflow: false, overrideAuthorized: true }).cleared).toBe(true);
  });
});
