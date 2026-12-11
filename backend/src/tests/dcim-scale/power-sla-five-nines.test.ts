import { computePowerSlaFiveNines } from '../../modules/dcim-scale/power-sla-five-nines';

describe('computePowerSlaFiveNines', () => {
  it('computes ratio KPI against 99.9% SLA benchmark', () => {
    expect(computePowerSlaFiveNines(100.0, 100).meetsTarget).toBe(true);
    expect(computePowerSlaFiveNines(91.9, 100).meetsTarget).toBe(false);
  });

  it('rejects zero or negative denominator', () => {
    expect(() => computePowerSlaFiveNines(10, 0)).toThrow('totalMins');
  });
});
