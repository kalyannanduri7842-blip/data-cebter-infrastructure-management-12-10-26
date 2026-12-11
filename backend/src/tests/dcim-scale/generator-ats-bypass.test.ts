import { verifyGeneratorAtsBypass } from '../../modules/dcim-scale/generator-ats-bypass';

describe('verifyGeneratorAtsBypass', () => {
  it('blocks clearance when mandatory checks fail and permits explicit override', () => {
    const failed = verifyGeneratorAtsBypass({ atsHealthy: false, upsRedundantN1: true });
    expect(failed.cleared).toBe(false);
    expect(failed.blockers).toEqual(['ATS_FAULT']);

    expect(verifyGeneratorAtsBypass({ atsHealthy: true, upsRedundantN1: true })).toEqual({ cleared: true, blockers: [] });
    expect(verifyGeneratorAtsBypass({ atsHealthy: false, upsRedundantN1: false, overrideAuthorized: true }).cleared).toBe(true);
  });
});
