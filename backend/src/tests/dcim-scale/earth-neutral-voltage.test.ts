import { evaluateEarthNeutralVoltage } from '../../modules/dcim-scale/earth-neutral-voltage';

describe('evaluateEarthNeutralVoltage', () => {
  it('classifies NORMAL, WARNING (>= 2.0), and CRITICAL (>= 4.0) V', () => {
    expect(evaluateEarthNeutralVoltage(1.2).severity).toBe('NORMAL');
    expect(evaluateEarthNeutralVoltage(3.0).severity).toBe('WARNING');
    const crit = evaluateEarthNeutralVoltage(4.8);
    expect(crit.severity).toBe('CRITICAL');
    expect(crit.actionRequired).toBe(true);
  });

  it('rejects negative or non-finite readings', () => {
    expect(() => evaluateEarthNeutralVoltage(-1)).toThrow('ngVolts');
  });
});
