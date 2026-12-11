export interface VesdaSmokeAspirateStatus {
  obscurationPct: number;
  unit: '%';
  severity: 'NORMAL' | 'WARNING' | 'CRITICAL';
  actionRequired: boolean;
}

/**
 * Triggers pre-alarm rack-row fan shutdown prior to FM-200 discharge.
 */
export function evaluateVesdaSmokeAspirate(value: number): VesdaSmokeAspirateStatus {
  if (!Number.isFinite(value) || value < 0) {
    throw new Error('obscurationPct must be a non-negative finite number');
  }
  if (value >= 0.25) {
    return { obscurationPct: value, unit: '%', severity: 'CRITICAL', actionRequired: true };
  }
  if (value >= 0.08) {
    return { obscurationPct: value, unit: '%', severity: 'WARNING', actionRequired: false };
  }
  return { obscurationPct: value, unit: '%', severity: 'NORMAL', actionRequired: false };
}
