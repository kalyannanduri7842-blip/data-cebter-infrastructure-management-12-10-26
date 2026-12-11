import { computeRenewablePpaShare } from '../../modules/dcim-scale/renewable-ppa-share';

describe('computeRenewablePpaShare', () => {
  it('computes ratio KPI against 60% SLA benchmark', () => {
    expect(computeRenewablePpaShare(64, 100).meetsTarget).toBe(true);
    expect(computeRenewablePpaShare(52, 100).meetsTarget).toBe(false);
  });

  it('rejects zero or negative denominator', () => {
    expect(() => computeRenewablePpaShare(10, 0)).toThrow('totalFacilityKwh');
  });
});
