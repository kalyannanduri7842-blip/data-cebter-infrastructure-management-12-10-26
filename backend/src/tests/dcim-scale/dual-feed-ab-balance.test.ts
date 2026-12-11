import { computeDualFeedAbBalance } from '../../modules/dcim-scale/dual-feed-ab-balance';

describe('computeDualFeedAbBalance', () => {
  it('computes ratio KPI against 90% SLA benchmark', () => {
    expect(computeDualFeedAbBalance(94, 100).meetsTarget).toBe(true);
    expect(computeDualFeedAbBalance(82, 100).meetsTarget).toBe(false);
  });

  it('rejects zero or negative denominator', () => {
    expect(() => computeDualFeedAbBalance(10, 0)).toThrow('totalCabinets');
  });
});
