export interface VoltageThdHarmonicsStatus {
  thdPct: number;
  unit: '%';
  severity: 'NORMAL' | 'WARNING' | 'CRITICAL';
  actionRequired: boolean;
}

/**
 * Flags excessive non-linear server PSU harmonic distortion >5% THD.
 */
export function evaluateVoltageThdHarmonics(value: number): VoltageThdHarmonicsStatus {
  if (!Number.isFinite(value) || value < 0) {
    throw new Error('thdPct must be a non-negative finite number');
  }
  if (value >= 7.5) {
    return { thdPct: value, unit: '%', severity: 'CRITICAL', actionRequired: true };
  }
  if (value >= 4.5) {
    return { thdPct: value, unit: '%', severity: 'WARNING', actionRequired: false };
  }
  return { thdPct: value, unit: '%', severity: 'NORMAL', actionRequired: false };
}
