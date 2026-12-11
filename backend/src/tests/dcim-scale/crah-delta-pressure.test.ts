import { evaluateCrahDeltaPressure } from '../../modules/dcim-scale/crah-delta-pressure';

describe('evaluateCrahDeltaPressure', () => {
  it('classifies NORMAL, WARNING (<= 14), and CRITICAL (<= 8) Pa', () => {
    expect(evaluateCrahDeltaPressure(19.6).severity).toBe('NORMAL');
    expect(evaluateCrahDeltaPressure(11.0).severity).toBe('WARNING');
    const crit = evaluateCrahDeltaPressure(5.6);
    expect(crit.severity).toBe('CRITICAL');
    expect(crit.actionRequired).toBe(true);
  });

  it('rejects negative or non-finite readings', () => {
    expect(() => evaluateCrahDeltaPressure(-1)).toThrow('staticPa');
  });
});
