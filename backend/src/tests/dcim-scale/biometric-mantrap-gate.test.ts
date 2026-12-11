import { verifyBiometricMantrapGate } from '../../modules/dcim-scale/biometric-mantrap-gate';

describe('verifyBiometricMantrapGate', () => {
  it('blocks clearance when mandatory checks fail and permits explicit override', () => {
    const failed = verifyBiometricMantrapGate({ palmVeinMatched: false, singleOccupancyWeight: true });
    expect(failed.cleared).toBe(false);
    expect(failed.blockers).toEqual(['BIOMETRIC_FAIL']);

    expect(verifyBiometricMantrapGate({ palmVeinMatched: true, singleOccupancyWeight: true })).toEqual({ cleared: true, blockers: [] });
    expect(verifyBiometricMantrapGate({ palmVeinMatched: false, singleOccupancyWeight: false, overrideAuthorized: true }).cleared).toBe(true);
  });
});
