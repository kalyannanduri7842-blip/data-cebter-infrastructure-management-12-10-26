import { verifyCctvBlindspotAudit } from '../../modules/dcim-scale/cctv-blindspot-audit';

describe('verifyCctvBlindspotAudit', () => {
  it('blocks clearance when mandatory checks fail and permits explicit override', () => {
    const failed = verifyCctvBlindspotAudit({ socCameraCovered: false, cageGroundBonded: true });
    expect(failed.cleared).toBe(false);
    expect(failed.blockers).toEqual(['CCTV_BLINDSPOT']);

    expect(verifyCctvBlindspotAudit({ socCameraCovered: true, cageGroundBonded: true })).toEqual({ cleared: true, blockers: [] });
    expect(verifyCctvBlindspotAudit({ socCameraCovered: false, cageGroundBonded: false, overrideAuthorized: true }).cleared).toBe(true);
  });
});
