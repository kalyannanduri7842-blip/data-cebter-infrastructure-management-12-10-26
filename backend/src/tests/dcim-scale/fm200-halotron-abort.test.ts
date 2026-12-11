import { verifyFm200HalotronAbort } from '../../modules/dcim-scale/fm200-halotron-abort';

describe('verifyFm200HalotronAbort', () => {
  it('blocks clearance when mandatory checks fail and permits explicit override', () => {
    const failed = verifyFm200HalotronAbort({ crossZoneConfirmed: false, dampersClosed: true });
    expect(failed.cleared).toBe(false);
    expect(failed.blockers).toEqual(['SINGLE_SENSOR_ONLY']);

    expect(verifyFm200HalotronAbort({ crossZoneConfirmed: true, dampersClosed: true })).toEqual({ cleared: true, blockers: [] });
    expect(verifyFm200HalotronAbort({ crossZoneConfirmed: false, dampersClosed: false, overrideAuthorized: true }).cleared).toBe(true);
  });
});
