import { evaluateThreePhaseImbalance } from '../../modules/dcim-scale/three-phase-imbalance';

describe('evaluateThreePhaseImbalance', () => {
  it('classifies NORMAL, WARNING (>= 15), and CRITICAL (>= 25) %', () => {
    expect(evaluateThreePhaseImbalance(9.0).severity).toBe('NORMAL');
    expect(evaluateThreePhaseImbalance(20.0).severity).toBe('WARNING');
    const crit = evaluateThreePhaseImbalance(30.0);
    expect(crit.severity).toBe('CRITICAL');
    expect(crit.actionRequired).toBe(true);
  });

  it('rejects negative or non-finite readings', () => {
    expect(() => evaluateThreePhaseImbalance(-1)).toThrow('imbalancePct');
  });
});
