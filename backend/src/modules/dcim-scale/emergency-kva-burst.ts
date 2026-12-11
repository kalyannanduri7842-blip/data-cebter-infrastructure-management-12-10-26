export interface EmergencyKvaBurstBill {
  extraKw: number;
  billableUnits: number;
  grossCharge: number;
  netPayable: number;
}

/**
 * Prices short-term busway tap upgrade fees per kW over base.
 */
export function calculateEmergencyKvaBurst(units: number, customRate = 2400): EmergencyKvaBurstBill {
  if (!Number.isFinite(units) || units < 0 || customRate < 0) {
    throw new Error('extraKw and rate must be non-negative');
  }
  const billableUnits = Number(Math.max(0, units - 0).toFixed(2));
  const grossCharge = Number((billableUnits * customRate * (1 + 18 / 100)).toFixed(2));
  const cappedTotal = grossCharge;
  return {
    extraKw: units,
    billableUnits,
    grossCharge,
    netPayable: Number(cappedTotal.toFixed(2)),
  };
}
