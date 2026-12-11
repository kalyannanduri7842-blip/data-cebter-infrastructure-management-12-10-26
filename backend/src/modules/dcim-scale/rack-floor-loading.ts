export interface RackFloorLoadingStatus {
  rackKg: number;
  unit: 'kg';
  severity: 'NORMAL' | 'WARNING' | 'CRITICAL';
  actionRequired: boolean;
}

/**
 * Prevents heavy AI GPU/UPS cabinets overloading raised-floor pedestals.
 */
export function evaluateRackFloorLoading(value: number): RackFloorLoadingStatus {
  if (!Number.isFinite(value) || value < 0) {
    throw new Error('rackKg must be a non-negative finite number');
  }
  if (value >= 1350) {
    return { rackKg: value, unit: 'kg', severity: 'CRITICAL', actionRequired: true };
  }
  if (value >= 1100) {
    return { rackKg: value, unit: 'kg', severity: 'WARNING', actionRequired: false };
  }
  return { rackKg: value, unit: 'kg', severity: 'NORMAL', actionRequired: false };
}
