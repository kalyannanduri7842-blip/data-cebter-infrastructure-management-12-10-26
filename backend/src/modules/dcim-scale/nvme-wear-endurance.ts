export interface NvmeWearEnduranceStatus {
  wearLeftPct: number;
  unit: '%';
  severity: 'NORMAL' | 'WARNING' | 'CRITICAL';
  actionRequired: boolean;
}

/**
 * Schedules hot-swap drive replacement before RAID rebuild risk.
 */
export function evaluateNvmeWearEndurance(value: number): NvmeWearEnduranceStatus {
  if (!Number.isFinite(value) || value < 0) {
    throw new Error('wearLeftPct must be a non-negative finite number');
  }
  if (value <= 8) {
    return { wearLeftPct: value, unit: '%', severity: 'CRITICAL', actionRequired: true };
  }
  if (value <= 18) {
    return { wearLeftPct: value, unit: '%', severity: 'WARNING', actionRequired: false };
  }
  return { wearLeftPct: value, unit: '%', severity: 'NORMAL', actionRequired: false };
}
