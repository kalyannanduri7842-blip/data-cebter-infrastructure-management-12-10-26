export interface CoolingTowerCondStatus {
  condUsCm: number;
  unit: 'uS/cm';
  severity: 'NORMAL' | 'WARNING' | 'CRITICAL';
  actionRequired: boolean;
}

/**
 * Triggers bleed-off valve when total dissolved solids climb.
 */
export function evaluateCoolingTowerCond(value: number): CoolingTowerCondStatus {
  if (!Number.isFinite(value) || value < 0) {
    throw new Error('condUsCm must be a non-negative finite number');
  }
  if (value >= 1900) {
    return { condUsCm: value, unit: 'uS/cm', severity: 'CRITICAL', actionRequired: true };
  }
  if (value >= 1400) {
    return { condUsCm: value, unit: 'uS/cm', severity: 'WARNING', actionRequired: false };
  }
  return { condUsCm: value, unit: 'uS/cm', severity: 'NORMAL', actionRequired: false };
}
