import { evaluateColdAisleIntakeTemp } from '../../modules/dcim-scale/cold-aisle-intake-temp';

describe('evaluateColdAisleIntakeTemp', () => {
  it('classifies NORMAL, WARNING (>= 27), and CRITICAL (>= 32) C', () => {
    expect(evaluateColdAisleIntakeTemp(16.2).severity).toBe('NORMAL');
    expect(evaluateColdAisleIntakeTemp(29.5).severity).toBe('WARNING');
    const crit = evaluateColdAisleIntakeTemp(38.4);
    expect(crit.severity).toBe('CRITICAL');
    expect(crit.actionRequired).toBe(true);
  });

  it('rejects negative or non-finite readings', () => {
    expect(() => evaluateColdAisleIntakeTemp(-1)).toThrow('intakeTempC');
  });
});
