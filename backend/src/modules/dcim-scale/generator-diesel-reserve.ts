export interface GeneratorDieselReserveStatus {
  fuelHoursLeft: number;
  unit: 'hrs';
  severity: 'NORMAL' | 'WARNING' | 'CRITICAL';
  actionRequired: boolean;
}

/**
 * Enforces minimum 48-hour emergency diesel fuel reserve threshold.
 */
export function evaluateGeneratorDieselReserve(value: number): GeneratorDieselReserveStatus {
  if (!Number.isFinite(value) || value < 0) {
    throw new Error('fuelHoursLeft must be a non-negative finite number');
  }
  if (value <= 24) {
    return { fuelHoursLeft: value, unit: 'hrs', severity: 'CRITICAL', actionRequired: true };
  }
  if (value <= 48) {
    return { fuelHoursLeft: value, unit: 'hrs', severity: 'WARNING', actionRequired: false };
  }
  return { fuelHoursLeft: value, unit: 'hrs', severity: 'NORMAL', actionRequired: false };
}
