export interface AfterhoursEscortFeeBill {
  hours: number;
  billableUnits: number;
  grossCharge: number;
  netPayable: number;
}

/**
 * Charges dedicated guard escort hours during after-hours maintenance.
 */
export function calculateAfterhoursEscortFee(units: number, customRate = 1100): AfterhoursEscortFeeBill {
  if (!Number.isFinite(units) || units < 0 || customRate < 0) {
    throw new Error('hours and rate must be non-negative');
  }
  const billableUnits = Number(Math.max(0, units - 0).toFixed(2));
  const grossCharge = Number((billableUnits * customRate * (1 + 18 / 100)).toFixed(2));
  const cappedTotal = grossCharge;
  return {
    hours: units,
    billableUnits,
    grossCharge,
    netPayable: Number(cappedTotal.toFixed(2)),
  };
}
