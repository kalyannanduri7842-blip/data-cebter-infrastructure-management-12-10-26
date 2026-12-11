import { verifyBuswayTapoffLock } from '../../modules/dcim-scale/busway-tapoff-lock';

describe('verifyBuswayTapoffLock', () => {
  it('blocks clearance when mandatory checks fail and permits explicit override', () => {
    const failed = verifyBuswayTapoffLock({ tapBoxLocked: false, irThermalZeroHotspot: true });
    expect(failed.cleared).toBe(false);
    expect(failed.blockers).toEqual(['TAPBOX_UNLOCKED']);

    expect(verifyBuswayTapoffLock({ tapBoxLocked: true, irThermalZeroHotspot: true })).toEqual({ cleared: true, blockers: [] });
    expect(verifyBuswayTapoffLock({ tapBoxLocked: false, irThermalZeroHotspot: false, overrideAuthorized: true }).cleared).toBe(true);
  });
});
