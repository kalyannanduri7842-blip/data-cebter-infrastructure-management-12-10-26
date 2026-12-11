export interface BiometricDoorHeldStatus {
  openSeconds: number;
  unit: 'sec';
  severity: 'NORMAL' | 'WARNING' | 'CRITICAL';
  actionRequired: boolean;
}

/**
 * Alerts SOC security when badge access doors remain propped open.
 */
export function evaluateBiometricDoorHeld(value: number): BiometricDoorHeldStatus {
  if (!Number.isFinite(value) || value < 0) {
    throw new Error('openSeconds must be a non-negative finite number');
  }
  if (value >= 60) {
    return { openSeconds: value, unit: 'sec', severity: 'CRITICAL', actionRequired: true };
  }
  if (value >= 25) {
    return { openSeconds: value, unit: 'sec', severity: 'WARNING', actionRequired: false };
  }
  return { openSeconds: value, unit: 'sec', severity: 'NORMAL', actionRequired: false };
}
