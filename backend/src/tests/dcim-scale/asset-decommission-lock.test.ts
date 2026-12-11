import { verifyAssetDecommissionLock } from '../../modules/dcim-scale/asset-decommission-lock';

describe('verifyAssetDecommissionLock', () => {
  it('blocks clearance when mandatory checks fail and permits explicit override', () => {
    const failed = verifyAssetDecommissionLock({ pduOutletsOff: false, patchCablesRemoved: true });
    expect(failed.cleared).toBe(false);
    expect(failed.blockers).toEqual(['OUTLETS_STILL_LIVE']);

    expect(verifyAssetDecommissionLock({ pduOutletsOff: true, patchCablesRemoved: true })).toEqual({ cleared: true, blockers: [] });
    expect(verifyAssetDecommissionLock({ pduOutletsOff: false, patchCablesRemoved: false, overrideAuthorized: true }).cleared).toBe(true);
  });
});
