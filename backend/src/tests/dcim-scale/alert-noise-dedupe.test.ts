import { computeAlertNoiseDedupe } from '../../modules/dcim-scale/alert-noise-dedupe';

describe('computeAlertNoiseDedupe', () => {
  it('computes ratio KPI against 65% SLA benchmark', () => {
    expect(computeAlertNoiseDedupe(69, 100).meetsTarget).toBe(true);
    expect(computeAlertNoiseDedupe(57, 100).meetsTarget).toBe(false);
  });

  it('rejects zero or negative denominator', () => {
    expect(() => computeAlertNoiseDedupe(10, 0)).toThrow('rawEvents');
  });
});
