import { computeCagePowerUtilization } from '../../modules/dcim-scale/cage-power-utilization';

describe('computeCagePowerUtilization', () => {
  it('computes ratio KPI against 68% SLA benchmark', () => {
    expect(computeCagePowerUtilization(72, 100).meetsTarget).toBe(true);
    expect(computeCagePowerUtilization(60, 100).meetsTarget).toBe(false);
  });

  it('rejects zero or negative denominator', () => {
    expect(() => computeCagePowerUtilization(10, 0)).toThrow('contractedKw');
  });
});
