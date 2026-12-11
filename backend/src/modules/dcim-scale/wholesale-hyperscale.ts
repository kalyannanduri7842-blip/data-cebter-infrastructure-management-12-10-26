export interface WholesaleHyperscaleSplit {
  coreShellRentInr: number;
  mepAmortizationInr: number;
  propertyMgmtInr: number;
}

/**
 * Splits hyperscale lease inflows into building shell, MEP capex, and admin.
 */
export function allocateWholesaleHyperscale(grossAmount: number): WholesaleHyperscaleSplit {
  if (!Number.isFinite(grossAmount) || grossAmount < 0) {
    throw new Error('grossAmount must be non-negative');
  }
  const coreShellRentInr = Number((grossAmount * (42 / 100)).toFixed(2));
  const mepAmortizationInr = Number((grossAmount * (46 / 100)).toFixed(2));
  const propertyMgmtInr = Number(Math.max(0, grossAmount - coreShellRentInr - mepAmortizationInr).toFixed(2));
  return { coreShellRentInr, mepAmortizationInr, propertyMgmtInr };
}
