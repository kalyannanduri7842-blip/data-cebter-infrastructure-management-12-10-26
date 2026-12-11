export interface EarthNeutralVoltageStatus {
  ngVolts: number;
  unit: 'V';
  severity: 'NORMAL' | 'WARNING' | 'CRITICAL';
  actionRequired: boolean;
}

/**
 * Monitors stray N-G volts threatening sensitive SAN/AI chassis.
 */
export function evaluateEarthNeutralVoltage(value: number): EarthNeutralVoltageStatus {
  if (!Number.isFinite(value) || value < 0) {
    throw new Error('ngVolts must be a non-negative finite number');
  }
  if (value >= 4.0) {
    return { ngVolts: value, unit: 'V', severity: 'CRITICAL', actionRequired: true };
  }
  if (value >= 2.0) {
    return { ngVolts: value, unit: 'V', severity: 'WARNING', actionRequired: false };
  }
  return { ngVolts: value, unit: 'V', severity: 'NORMAL', actionRequired: false };
}
