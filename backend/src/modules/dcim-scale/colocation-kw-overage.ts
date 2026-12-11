export interface ColocationKwOverageBill {
  kwUsed: number;
  billableUnits: number;
  grossCharge: number;
  netPayable: number;
}

/**
 * Bills metered kW peaks exceeding contracted rack power ceiling.
 */
export function calculateColocationKwOverage(units: number, customRate = 1250): ColocationKwOverageBill {
  if (!Number.isFinite(units) || units < 0 || customRate < 0) {
    throw new Error('kwUsed and rate must be non-negative');
  }
  const billableUnits = Number(Math.max(0, units - 8).toFixed(2));
  const grossCharge = Number((billableUnits * customRate * (1 + 18 / 100)).toFixed(2));
  const cappedTotal = grossCharge;
  return {
    kwUsed: units,
    billableUnits,
    grossCharge,
    netPayable: Number(cappedTotal.toFixed(2)),
  };
}
