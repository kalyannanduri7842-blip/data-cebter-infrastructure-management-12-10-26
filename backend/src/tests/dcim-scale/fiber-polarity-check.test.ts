import { verifyFiberPolarityCheck } from '../../modules/dcim-scale/fiber-polarity-check';

describe('verifyFiberPolarityCheck', () => {
  it('blocks clearance when mandatory checks fail and permits explicit override', () => {
    const failed = verifyFiberPolarityCheck({ otdrLossPassed: false, polarityVerified: true });
    expect(failed.cleared).toBe(false);
    expect(failed.blockers).toEqual(['FIBER_HIGH_LOSS']);

    expect(verifyFiberPolarityCheck({ otdrLossPassed: true, polarityVerified: true })).toEqual({ cleared: true, blockers: [] });
    expect(verifyFiberPolarityCheck({ otdrLossPassed: false, polarityVerified: false, overrideAuthorized: true }).cleared).toBe(true);
  });
});
