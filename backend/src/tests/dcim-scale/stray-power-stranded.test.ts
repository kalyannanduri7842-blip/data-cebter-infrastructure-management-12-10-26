import { computeStrayPowerStranded } from '../../modules/dcim-scale/stray-power-stranded';

describe('computeStrayPowerStranded', () => {
  it('computes ratio KPI against 8% SLA benchmark', () => {
    expect(computeStrayPowerStranded(4.0, 100).meetsTarget).toBe(true);
    expect(computeStrayPowerStranded(14, 100).meetsTarget).toBe(false);
  });

  it('rejects zero or negative denominator', () => {
    expect(() => computeStrayPowerStranded(10, 0)).toThrow('totalUpsKw');
  });
});
