export interface DdosScrubbingBurstBill {
  attackGbps: number;
  billableUnits: number;
  grossCharge: number;
  netPayable: number;
}

/**
 * Calculates scrubbing fees past 10 Gbps included baseline shield.
 */
export function calculateDdosScrubbingBurst(units: number, customRate = 450): DdosScrubbingBurstBill {
  if (!Number.isFinite(units) || units < 0 || customRate < 0) {
    throw new Error('attackGbps and rate must be non-negative');
  }
  const billableUnits = Number(Math.max(0, units - 10).toFixed(2));
  const grossCharge = Number((billableUnits * customRate * (1 + 18 / 100)).toFixed(2));
  const cappedTotal = Math.min(50000, grossCharge);
  return {
    attackGbps: units,
    billableUnits,
    grossCharge,
    netPayable: Number(cappedTotal.toFixed(2)),
  };
}
