import { evaluatePueEfficiencyDrift } from '../../modules/dcim-scale/pue-efficiency-drift';

describe('evaluatePueEfficiencyDrift', () => {
  it('classifies NORMAL, WARNING (>= 145), and CRITICAL (>= 165) PUE*100', () => {
    expect(evaluatePueEfficiencyDrift(87.0).severity).toBe('NORMAL');
    expect(evaluatePueEfficiencyDrift(155.0).severity).toBe('WARNING');
    const crit = evaluatePueEfficiencyDrift(198.0);
    expect(crit.severity).toBe('CRITICAL');
    expect(crit.actionRequired).toBe(true);
  });

  it('rejects negative or non-finite readings', () => {
    expect(() => evaluatePueEfficiencyDrift(-1)).toThrow('pueX100');
  });
});
