import { evaluateChassisIntakeDelta } from '../../modules/dcim-scale/chassis-intake-delta';

describe('evaluateChassisIntakeDelta', () => {
  it('classifies NORMAL, WARNING (>= 22), and CRITICAL (>= 30) C', () => {
    expect(evaluateChassisIntakeDelta(13.2).severity).toBe('NORMAL');
    expect(evaluateChassisIntakeDelta(26.0).severity).toBe('WARNING');
    const crit = evaluateChassisIntakeDelta(36.0);
    expect(crit.severity).toBe('CRITICAL');
    expect(crit.actionRequired).toBe(true);
  });

  it('rejects negative or non-finite readings', () => {
    expect(() => evaluateChassisIntakeDelta(-1)).toThrow('deltaTC');
  });
});
