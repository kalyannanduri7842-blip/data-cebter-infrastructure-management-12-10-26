export interface CustomCageCameraBill {
  cameras: number;
  billableUnits: number;
  grossCharge: number;
  netPayable: number;
}

/**
 * Bills extra 90-day video retention cameras past 2 base feeds.
 */
export function calculateCustomCageCamera(units: number, customRate = 1500): CustomCageCameraBill {
  if (!Number.isFinite(units) || units < 0 || customRate < 0) {
    throw new Error('cameras and rate must be non-negative');
  }
  const billableUnits = Number(Math.max(0, units - 2).toFixed(2));
  const grossCharge = Number((billableUnits * customRate * (1 + 18 / 100)).toFixed(2));
  const cappedTotal = grossCharge;
  return {
    cameras: units,
    billableUnits,
    grossCharge,
    netPayable: Number(cappedTotal.toFixed(2)),
  };
}
