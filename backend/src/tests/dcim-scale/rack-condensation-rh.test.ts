import { evaluateRackCondensationRh } from '../../modules/dcim-scale/rack-condensation-rh';

describe('evaluateRackCondensationRh', () => {
  it('classifies NORMAL, WARNING (>= 62), and CRITICAL (>= 72) %', () => {
    expect(evaluateRackCondensationRh(37.2).severity).toBe('NORMAL');
    expect(evaluateRackCondensationRh(67.0).severity).toBe('WARNING');
    const crit = evaluateRackCondensationRh(86.4);
    expect(crit.severity).toBe('CRITICAL');
    expect(crit.actionRequired).toBe(true);
  });

  it('rejects negative or non-finite readings', () => {
    expect(() => evaluateRackCondensationRh(-1)).toThrow('rhPct');
  });
});
