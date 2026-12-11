export interface DieselSurchargePassthruBill {
  genRunHours: number;
  billableUnits: number;
  grossCharge: number;
  netPayable: number;
}

/**
 * Recovers auxiliary diesel kWh cost past 2 monthly test hours.
 */
export function calculateDieselSurchargePassthru(units: number, customRate = 6500): DieselSurchargePassthruBill {
  if (!Number.isFinite(units) || units < 0 || customRate < 0) {
    throw new Error('genRunHours and rate must be non-negative');
  }
  const billableUnits = Number(Math.max(0, units - 2).toFixed(2));
  const grossCharge = Number((billableUnits * customRate * (1 + 5 / 100)).toFixed(2));
  const cappedTotal = grossCharge;
  return {
    genRunHours: units,
    billableUnits,
    grossCharge,
    netPayable: Number(cappedTotal.toFixed(2)),
  };
}
