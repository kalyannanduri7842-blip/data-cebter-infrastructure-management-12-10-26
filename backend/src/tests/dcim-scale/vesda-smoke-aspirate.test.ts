import { evaluateVesdaSmokeAspirate } from '../../modules/dcim-scale/vesda-smoke-aspirate';

describe('evaluateVesdaSmokeAspirate', () => {
  it('classifies NORMAL, WARNING (>= 0.08), and CRITICAL (>= 0.25) %', () => {
    expect(evaluateVesdaSmokeAspirate(0.05).severity).toBe('NORMAL');
    expect(evaluateVesdaSmokeAspirate(0.17).severity).toBe('WARNING');
    const crit = evaluateVesdaSmokeAspirate(0.3);
    expect(crit.severity).toBe('CRITICAL');
    expect(crit.actionRequired).toBe(true);
  });

  it('rejects negative or non-finite readings', () => {
    expect(() => evaluateVesdaSmokeAspirate(-1)).toThrow('obscurationPct');
  });
});
