import { evaluateBiometricDoorHeld } from '../../modules/dcim-scale/biometric-door-held';

describe('evaluateBiometricDoorHeld', () => {
  it('classifies NORMAL, WARNING (>= 25), and CRITICAL (>= 60) sec', () => {
    expect(evaluateBiometricDoorHeld(15.0).severity).toBe('NORMAL');
    expect(evaluateBiometricDoorHeld(42.5).severity).toBe('WARNING');
    const crit = evaluateBiometricDoorHeld(72.0);
    expect(crit.severity).toBe('CRITICAL');
    expect(crit.actionRequired).toBe(true);
  });

  it('rejects negative or non-finite readings', () => {
    expect(() => evaluateBiometricDoorHeld(-1)).toThrow('openSeconds');
  });
});
