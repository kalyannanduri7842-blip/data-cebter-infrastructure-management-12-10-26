import { computeWueWaterEfficiency } from '../../modules/dcim-scale/wue-water-efficiency';

describe('computeWueWaterEfficiency', () => {
  it('computes ratio KPI against 50% SLA benchmark', () => {
    expect(computeWueWaterEfficiency(54, 100).meetsTarget).toBe(true);
    expect(computeWueWaterEfficiency(42, 100).meetsTarget).toBe(false);
  });

  it('rejects zero or negative denominator', () => {
    expect(() => computeWueWaterEfficiency(10, 0)).toThrow('totalCoolingWaterL');
  });
});
