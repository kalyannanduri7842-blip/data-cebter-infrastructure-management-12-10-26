export interface LiquidDlcManifoldStatus {
  dropKpa: number;
  unit: 'kPa';
  severity: 'NORMAL' | 'WARNING' | 'CRITICAL';
  actionRequired: boolean;
}

/**
 * Monitors high-density AI GPU rack manifold loop pressure loss.
 */
export function evaluateLiquidDlcManifold(value: number): LiquidDlcManifoldStatus {
  if (!Number.isFinite(value) || value < 0) {
    throw new Error('dropKpa must be a non-negative finite number');
  }
  if (value >= 45) {
    return { dropKpa: value, unit: 'kPa', severity: 'CRITICAL', actionRequired: true };
  }
  if (value >= 25) {
    return { dropKpa: value, unit: 'kPa', severity: 'WARNING', actionRequired: false };
  }
  return { dropKpa: value, unit: 'kPa', severity: 'NORMAL', actionRequired: false };
}
