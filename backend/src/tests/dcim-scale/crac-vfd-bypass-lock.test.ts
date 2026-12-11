import { verifyCracVfdBypassLock } from '../../modules/dcim-scale/crac-vfd-bypass-lock';

describe('verifyCracVfdBypassLock', () => {
  it('blocks clearance when mandatory checks fail and permits explicit override', () => {
    const failed = verifyCracVfdBypassLock({ adjacentN1ThermalOk: false, vfdLockedOut: true });
    expect(failed.cleared).toBe(false);
    expect(failed.blockers).toEqual(['INSUFFICIENT_COOLING_N1']);

    expect(verifyCracVfdBypassLock({ adjacentN1ThermalOk: true, vfdLockedOut: true })).toEqual({ cleared: true, blockers: [] });
    expect(verifyCracVfdBypassLock({ adjacentN1ThermalOk: false, vfdLockedOut: false, overrideAuthorized: true }).cleared).toBe(true);
  });
});
