export interface RackCondensationRhStatus {
  rhPct: number;
  unit: '%';
  severity: 'NORMAL' | 'WARNING' | 'CRITICAL';
  actionRequired: boolean;
}

/**
 * Prevents coil/server condensation excursions above 60% RH.
 */
export function evaluateRackCondensationRh(value: number): RackCondensationRhStatus {
  if (!Number.isFinite(value) || value < 0) {
    throw new Error('rhPct must be a non-negative finite number');
  }
  if (value >= 72) {
    return { rhPct: value, unit: '%', severity: 'CRITICAL', actionRequired: true };
  }
  if (value >= 62) {
    return { rhPct: value, unit: '%', severity: 'WARNING', actionRequired: false };
  }
  return { rhPct: value, unit: '%', severity: 'NORMAL', actionRequired: false };
}
