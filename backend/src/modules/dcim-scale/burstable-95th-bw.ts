export interface Burstable95thBwBill {
  mbps95th: number;
  billableUnits: number;
  grossCharge: number;
  netPayable: number;
}

/**
 * Calculates burstable Mbps billing past 1000 Mbps CIR commit.
 */
export function calculateBurstable95thBw(units: number, customRate = 18): Burstable95thBwBill {
  if (!Number.isFinite(units) || units < 0 || customRate < 0) {
    throw new Error('mbps95th and rate must be non-negative');
  }
  const billableUnits = Number(Math.max(0, units - 1000).toFixed(2));
  const grossCharge = Number((billableUnits * customRate * (1 + 18 / 100)).toFixed(2));
  const cappedTotal = grossCharge;
  return {
    mbps95th: units,
    billableUnits,
    grossCharge,
    netPayable: Number(cappedTotal.toFixed(2)),
  };
}
