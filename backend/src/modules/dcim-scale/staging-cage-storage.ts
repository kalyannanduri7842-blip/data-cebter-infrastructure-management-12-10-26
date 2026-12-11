export interface StagingCageStorageBill {
  palletDays: number;
  billableUnits: number;
  grossCharge: number;
  netPayable: number;
}

/**
 * Bills pallet storage days in loading dock past 3 free grace days.
 */
export function calculateStagingCageStorage(units: number, customRate = 1200): StagingCageStorageBill {
  if (!Number.isFinite(units) || units < 0 || customRate < 0) {
    throw new Error('palletDays and rate must be non-negative');
  }
  const billableUnits = Number(Math.max(0, units - 3).toFixed(2));
  const grossCharge = Number((billableUnits * customRate * (1 + 18 / 100)).toFixed(2));
  const cappedTotal = grossCharge;
  return {
    palletDays: units,
    billableUnits,
    grossCharge,
    netPayable: Number(cappedTotal.toFixed(2)),
  };
}
