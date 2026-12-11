export interface CrahDeltaPressureStatus {
  staticPa: number;
  unit: 'Pa';
  severity: 'NORMAL' | 'WARNING' | 'CRITICAL';
  actionRequired: boolean;
}

/**
 * Ensures perforated floor tiles receive adequate static air pressure.
 */
export function evaluateCrahDeltaPressure(value: number): CrahDeltaPressureStatus {
  if (!Number.isFinite(value) || value < 0) {
    throw new Error('staticPa must be a non-negative finite number');
  }
  if (value <= 8) {
    return { staticPa: value, unit: 'Pa', severity: 'CRITICAL', actionRequired: true };
  }
  if (value <= 14) {
    return { staticPa: value, unit: 'Pa', severity: 'WARNING', actionRequired: false };
  }
  return { staticPa: value, unit: 'Pa', severity: 'NORMAL', actionRequired: false };
}
