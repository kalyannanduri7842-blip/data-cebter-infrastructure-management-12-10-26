export interface SmartHandsOsReloadBill {
  servers: number;
  billableUnits: number;
  grossCharge: number;
  netPayable: number;
}

/**
 * Prices manual ISO console reinstalls past 0 free deployments.
 */
export function calculateSmartHandsOsReload(units: number, customRate = 2500): SmartHandsOsReloadBill {
  if (!Number.isFinite(units) || units < 0 || customRate < 0) {
    throw new Error('servers and rate must be non-negative');
  }
  const billableUnits = Number(Math.max(0, units - 0).toFixed(2));
  const grossCharge = Number((billableUnits * customRate * (1 + 18 / 100)).toFixed(2));
  const cappedTotal = grossCharge;
  return {
    servers: units,
    billableUnits,
    grossCharge,
    netPayable: Number(cappedTotal.toFixed(2)),
  };
}
