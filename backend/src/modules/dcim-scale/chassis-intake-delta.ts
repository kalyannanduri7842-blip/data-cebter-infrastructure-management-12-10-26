export interface ChassisIntakeDeltaStatus {
  deltaTC: number;
  unit: 'C';
  severity: 'NORMAL' | 'WARNING' | 'CRITICAL';
  actionRequired: boolean;
}

/**
 * Detects failing internal blade fan trays causing CPU throttling.
 */
export function evaluateChassisIntakeDelta(value: number): ChassisIntakeDeltaStatus {
  if (!Number.isFinite(value) || value < 0) {
    throw new Error('deltaTC must be a non-negative finite number');
  }
  if (value >= 30) {
    return { deltaTC: value, unit: 'C', severity: 'CRITICAL', actionRequired: true };
  }
  if (value >= 22) {
    return { deltaTC: value, unit: 'C', severity: 'WARNING', actionRequired: false };
  }
  return { deltaTC: value, unit: 'C', severity: 'NORMAL', actionRequired: false };
}
