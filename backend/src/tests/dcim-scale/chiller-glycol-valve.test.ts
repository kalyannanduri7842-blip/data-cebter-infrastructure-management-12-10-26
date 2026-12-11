import { verifyChillerGlycolValve } from '../../modules/dcim-scale/chiller-glycol-valve';

describe('verifyChillerGlycolValve', () => {
  it('blocks clearance when mandatory checks fail and permits explicit override', () => {
    const failed = verifyChillerGlycolValve({ wetBulbEconomizerOk: false, glycolValvesSynced: true });
    expect(failed.cleared).toBe(false);
    expect(failed.blockers).toEqual(['AMBIENT_TOO_WARM']);

    expect(verifyChillerGlycolValve({ wetBulbEconomizerOk: true, glycolValvesSynced: true })).toEqual({ cleared: true, blockers: [] });
    expect(verifyChillerGlycolValve({ wetBulbEconomizerOk: false, glycolValvesSynced: false, overrideAuthorized: true }).cleared).toBe(true);
  });
});
