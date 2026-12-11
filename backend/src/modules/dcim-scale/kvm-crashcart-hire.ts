export interface KvmCrashcartHireBill {
  days: number;
  billableUnits: number;
  grossCharge: number;
  netPayable: number;
}

/**
 * Bills out-of-band crashcart rental days beyond 1 courtesy day.
 */
export function calculateKvmCrashcartHire(units: number, customRate = 900): KvmCrashcartHireBill {
  if (!Number.isFinite(units) || units < 0 || customRate < 0) {
    throw new Error('days and rate must be non-negative');
  }
  const billableUnits = Number(Math.max(0, units - 1).toFixed(2));
  const grossCharge = Number((billableUnits * customRate * (1 + 18 / 100)).toFixed(2));
  const cappedTotal = grossCharge;
  return {
    days: units,
    billableUnits,
    grossCharge,
    netPayable: Number(cappedTotal.toFixed(2)),
  };
}
