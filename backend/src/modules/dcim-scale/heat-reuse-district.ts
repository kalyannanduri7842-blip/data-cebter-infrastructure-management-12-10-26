export interface HeatReuseDistrictSplit {
  campusHeatOffsetInr: number;
  heatExchangerOpsInr: number;
  esgCreditMarginInr: number;
}

/**
 * Allocates waste-heat district heating credits across partner, pump, and net.
 */
export function allocateHeatReuseDistrict(grossAmount: number): HeatReuseDistrictSplit {
  if (!Number.isFinite(grossAmount) || grossAmount < 0) {
    throw new Error('grossAmount must be non-negative');
  }
  const campusHeatOffsetInr = Number((grossAmount * (45 / 100)).toFixed(2));
  const heatExchangerOpsInr = Number((grossAmount * (25 / 100)).toFixed(2));
  const esgCreditMarginInr = Number(Math.max(0, grossAmount - campusHeatOffsetInr - heatExchangerOpsInr).toFixed(2));
  return { campusHeatOffsetInr, heatExchangerOpsInr, esgCreditMarginInr };
}
