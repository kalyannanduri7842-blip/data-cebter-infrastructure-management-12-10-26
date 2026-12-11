export interface ColdAisleIntakeTempStatus {
  intakeTempC: number;
  unit: 'C';
  severity: 'NORMAL' | 'WARNING' | 'CRITICAL';
  actionRequired: boolean;
}

/**
 * Monitors cold-aisle rack inlet temperatures against ASHRAE A1 caps.
 */
export function evaluateColdAisleIntakeTemp(value: number): ColdAisleIntakeTempStatus {
  if (!Number.isFinite(value) || value < 0) {
    throw new Error('intakeTempC must be a non-negative finite number');
  }
  if (value >= 32) {
    return { intakeTempC: value, unit: 'C', severity: 'CRITICAL', actionRequired: true };
  }
  if (value >= 27) {
    return { intakeTempC: value, unit: 'C', severity: 'WARNING', actionRequired: false };
  }
  return { intakeTempC: value, unit: 'C', severity: 'NORMAL', actionRequired: false };
}
