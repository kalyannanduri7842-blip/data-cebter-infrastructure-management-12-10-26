import { evaluateVoltageThdHarmonics } from '../../modules/dcim-scale/voltage-thd-harmonics';

describe('evaluateVoltageThdHarmonics', () => {
  it('classifies NORMAL, WARNING (>= 4.5), and CRITICAL (>= 7.5) %', () => {
    expect(evaluateVoltageThdHarmonics(2.7).severity).toBe('NORMAL');
    expect(evaluateVoltageThdHarmonics(6.0).severity).toBe('WARNING');
    const crit = evaluateVoltageThdHarmonics(9.0);
    expect(crit.severity).toBe('CRITICAL');
    expect(crit.actionRequired).toBe(true);
  });

  it('rejects negative or non-finite readings', () => {
    expect(() => evaluateVoltageThdHarmonics(-1)).toThrow('thdPct');
  });
});
