export interface RackDecommissionFeeBill {
  racksExited: number;
  billableUnits: number;
  grossCharge: number;
  netPayable: number;
}

/**
 * Calculates rack exit cleanup tariff per rack beyond 0 waivers.
 */
export function calculateRackDecommissionFee(units: number, customRate = 5500): RackDecommissionFeeBill {
  if (!Number.isFinite(units) || units < 0 || customRate < 0) {
    throw new Error('racksExited and rate must be non-negative');
  }
  const billableUnits = Number(Math.max(0, units - 0).toFixed(2));
  const grossCharge = Number((billableUnits * customRate * (1 + 18 / 100)).toFixed(2));
  const cappedTotal = grossCharge;
  return {
    racksExited: units,
    billableUnits,
    grossCharge,
    netPayable: Number(cappedTotal.toFixed(2)),
  };
}
