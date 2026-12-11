export interface TapeVaultRetrievalBill {
  recalls: number;
  billableUnits: number;
  grossCharge: number;
  netPayable: number;
}

/**
 * Bills expedited vault tape retrieval past 1 monthly free cycle.
 */
export function calculateTapeVaultRetrieval(units: number, customRate = 1800): TapeVaultRetrievalBill {
  if (!Number.isFinite(units) || units < 0 || customRate < 0) {
    throw new Error('recalls and rate must be non-negative');
  }
  const billableUnits = Number(Math.max(0, units - 1).toFixed(2));
  const grossCharge = Number((billableUnits * customRate * (1 + 18 / 100)).toFixed(2));
  const cappedTotal = grossCharge;
  return {
    recalls: units,
    billableUnits,
    grossCharge,
    netPayable: Number(cappedTotal.toFixed(2)),
  };
}
