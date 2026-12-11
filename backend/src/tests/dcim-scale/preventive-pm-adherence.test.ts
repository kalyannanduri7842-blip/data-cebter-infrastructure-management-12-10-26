import { computePreventivePmAdherence } from '../../modules/dcim-scale/preventive-pm-adherence';

describe('computePreventivePmAdherence', () => {
  it('computes ratio KPI against 98% SLA benchmark', () => {
    expect(computePreventivePmAdherence(100.0, 100).meetsTarget).toBe(true);
    expect(computePreventivePmAdherence(90, 100).meetsTarget).toBe(false);
  });

  it('rejects zero or negative denominator', () => {
    expect(() => computePreventivePmAdherence(10, 0)).toThrow('scheduledPms');
  });
});
