export interface CrossConnectFiberBill {
  crossConnects: number;
  billableUnits: number;
  grossCharge: number;
  netPayable: number;
}

/**
 * Bills carrier cross-connects past 2 bundled cage fibers.
 */
export function calculateCrossConnectFiber(units: number, customRate = 6500): CrossConnectFiberBill {
  if (!Number.isFinite(units) || units < 0 || customRate < 0) {
    throw new Error('crossConnects and rate must be non-negative');
  }
  const billableUnits = Number(Math.max(0, units - 2).toFixed(2));
  const grossCharge = Number((billableUnits * customRate * (1 + 18 / 100)).toFixed(2));
  const cappedTotal = grossCharge;
  return {
    crossConnects: units,
    billableUnits,
    grossCharge,
    netPayable: Number(cappedTotal.toFixed(2)),
  };
}
