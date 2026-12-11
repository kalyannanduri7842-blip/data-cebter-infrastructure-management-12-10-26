import { verifyDlcLeakManifoldLock } from '../../modules/dcim-scale/dlc-leak-manifold-lock';

describe('verifyDlcLeakManifoldLock', () => {
  it('blocks clearance when mandatory checks fail and permits explicit override', () => {
    const failed = verifyDlcLeakManifoldLock({ pressureHoldPassed: false, dripSensorArmed: true });
    expect(failed.cleared).toBe(false);
    expect(failed.blockers).toEqual(['MANIFOLD_LEAK_FAIL']);

    expect(verifyDlcLeakManifoldLock({ pressureHoldPassed: true, dripSensorArmed: true })).toEqual({ cleared: true, blockers: [] });
    expect(verifyDlcLeakManifoldLock({ pressureHoldPassed: false, dripSensorArmed: false, overrideAuthorized: true }).cleared).toBe(true);
  });
});
