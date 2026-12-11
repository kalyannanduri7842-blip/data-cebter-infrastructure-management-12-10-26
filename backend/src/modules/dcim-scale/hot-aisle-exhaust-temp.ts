export interface HotAisleExhaustTempStatus {
  exhaustTempC: number;
  unit: 'C';
  severity: 'NORMAL' | 'WARNING' | 'CRITICAL';
  actionRequired: boolean;
}

/**
 * Detects localized server exhaust hotspots risking CRAC capacity.
 */
export function evaluateHotAisleExhaustTemp(value: number): HotAisleExhaustTempStatus {
  if (!Number.isFinite(value) || value < 0) {
    throw new Error('exhaustTempC must be a non-negative finite number');
  }
  if (value >= 48) {
    return { exhaustTempC: value, unit: 'C', severity: 'CRITICAL', actionRequired: true };
  }
  if (value >= 40) {
    return { exhaustTempC: value, unit: 'C', severity: 'WARNING', actionRequired: false };
  }
  return { exhaustTempC: value, unit: 'C', severity: 'NORMAL', actionRequired: false };
}
