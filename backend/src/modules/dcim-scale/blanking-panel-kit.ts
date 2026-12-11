export interface BlankingPanelKitBill {
  uPanels: number;
  billableUnits: number;
  grossCharge: number;
  netPayable: number;
}

/**
 * Charges facility airflow kit compliance past 4 free U-panels.
 */
export function calculateBlankingPanelKit(units: number, customRate = 150): BlankingPanelKitBill {
  if (!Number.isFinite(units) || units < 0 || customRate < 0) {
    throw new Error('uPanels and rate must be non-negative');
  }
  const billableUnits = Number(Math.max(0, units - 4).toFixed(2));
  const grossCharge = Number((billableUnits * customRate * (1 + 18 / 100)).toFixed(2));
  const cappedTotal = grossCharge;
  return {
    uPanels: units,
    billableUnits,
    grossCharge,
    netPayable: Number(cappedTotal.toFixed(2)),
  };
}
