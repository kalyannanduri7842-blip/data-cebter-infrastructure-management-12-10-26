export interface PueEfficiencyDriftStatus {
  pueX100: number;
  unit: 'PUE*100';
  severity: 'NORMAL' | 'WARNING' | 'CRITICAL';
  actionRequired: boolean;
}

/**
 * Alerts energy managers when cooling overhead pushes PUE upwards.
 */
export function evaluatePueEfficiencyDrift(value: number): PueEfficiencyDriftStatus {
  if (!Number.isFinite(value) || value < 0) {
    throw new Error('pueX100 must be a non-negative finite number');
  }
  if (value >= 165) {
    return { pueX100: value, unit: 'PUE*100', severity: 'CRITICAL', actionRequired: true };
  }
  if (value >= 145) {
    return { pueX100: value, unit: 'PUE*100', severity: 'WARNING', actionRequired: false };
  }
  return { pueX100: value, unit: 'PUE*100', severity: 'NORMAL', actionRequired: false };
}
