export interface LiquidCoolantTopupBill {
  litersAdded: number;
  billableUnits: number;
  grossCharge: number;
  netPayable: number;
}

/**
 * Bills direct-liquid-cooling fluid liters past 2L commissioning.
 */
export function calculateLiquidCoolantTopup(units: number, customRate = 1400): LiquidCoolantTopupBill {
  if (!Number.isFinite(units) || units < 0 || customRate < 0) {
    throw new Error('litersAdded and rate must be non-negative');
  }
  const billableUnits = Number(Math.max(0, units - 2).toFixed(2));
  const grossCharge = Number((billableUnits * customRate * (1 + 18 / 100)).toFixed(2));
  const cappedTotal = grossCharge;
  return {
    litersAdded: units,
    billableUnits,
    grossCharge,
    netPayable: Number(cappedTotal.toFixed(2)),
  };
}
