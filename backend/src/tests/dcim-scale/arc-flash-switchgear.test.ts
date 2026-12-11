import { verifyArcFlashSwitchgear } from '../../modules/dcim-scale/arc-flash-switchgear';

describe('verifyArcFlashSwitchgear', () => {
  it('blocks clearance when mandatory checks fail and permits explicit override', () => {
    const failed = verifyArcFlashSwitchgear({ arcFlashPpeWorn: false, breakerLockedOut: true });
    expect(failed.cleared).toBe(false);
    expect(failed.blockers).toEqual(['ARC_PPE_MISSING']);

    expect(verifyArcFlashSwitchgear({ arcFlashPpeWorn: true, breakerLockedOut: true })).toEqual({ cleared: true, blockers: [] });
    expect(verifyArcFlashSwitchgear({ arcFlashPpeWorn: false, breakerLockedOut: false, overrideAuthorized: true }).cleared).toBe(true);
  });
});
