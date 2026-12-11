import { computeTenantNpsCsat } from '../../modules/dcim-scale/tenant-nps-csat';

describe('computeTenantNpsCsat', () => {
  it('computes ratio KPI against 90% SLA benchmark', () => {
    expect(computeTenantNpsCsat(94, 100).meetsTarget).toBe(true);
    expect(computeTenantNpsCsat(82, 100).meetsTarget).toBe(false);
  });

  it('rejects zero or negative denominator', () => {
    expect(() => computeTenantNpsCsat(10, 0)).toThrow('totalReviews');
  });
});
