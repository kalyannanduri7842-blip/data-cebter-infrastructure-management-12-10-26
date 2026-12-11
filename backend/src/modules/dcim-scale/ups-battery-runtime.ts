export interface UpsBatteryRuntimeStatus {
  runtimeMins: number;
  unit: 'mins';
  severity: 'NORMAL' | 'WARNING' | 'CRITICAL';
  actionRequired: boolean;
}

/**
 * Alerts power engineers when UPS battery bridge minutes drop dangerously.
 */
export function evaluateUpsBatteryRuntime(value: number): UpsBatteryRuntimeStatus {
  if (!Number.isFinite(value) || value < 0) {
    throw new Error('runtimeMins must be a non-negative finite number');
  }
  if (value <= 6) {
    return { runtimeMins: value, unit: 'mins', severity: 'CRITICAL', actionRequired: true };
  }
  if (value <= 12) {
    return { runtimeMins: value, unit: 'mins', severity: 'WARNING', actionRequired: false };
  }
  return { runtimeMins: value, unit: 'mins', severity: 'NORMAL', actionRequired: false };
}
