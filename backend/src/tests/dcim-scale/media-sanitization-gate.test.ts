import { verifyMediaSanitizationGate } from '../../modules/dcim-scale/media-sanitization-gate';

describe('verifyMediaSanitizationGate', () => {
  it('blocks clearance when mandatory checks fail and permits explicit override', () => {
    const failed = verifyMediaSanitizationGate({ serialScanned: false, dualWitnessSigned: true });
    expect(failed.cleared).toBe(false);
    expect(failed.blockers).toEqual(['SERIAL_UNSCANNED']);

    expect(verifyMediaSanitizationGate({ serialScanned: true, dualWitnessSigned: true })).toEqual({ cleared: true, blockers: [] });
    expect(verifyMediaSanitizationGate({ serialScanned: false, dualWitnessSigned: false, overrideAuthorized: true }).cleared).toBe(true);
  });
});
