export interface ChilledWaterLoopDtStatus {
  deltaTC: number;
  unit: 'C';
  severity: 'NORMAL' | 'WARNING' | 'CRITICAL';
  actionRequired: boolean;
}

/**
 * Detects low chilled-water Delta-T syndrome wasting pump energy.
 */
export function evaluateChilledWaterLoopDt(value: number): ChilledWaterLoopDtStatus {
  if (!Number.isFinite(value) || value < 0) {
    throw new Error('deltaTC must be a non-negative finite number');
  }
  if (value <= 2.5) {
    return { deltaTC: value, unit: 'C', severity: 'CRITICAL', actionRequired: true };
  }
  if (value <= 4.5) {
    return { deltaTC: value, unit: 'C', severity: 'WARNING', actionRequired: false };
  }
  return { deltaTC: value, unit: 'C', severity: 'NORMAL', actionRequired: false };
}
