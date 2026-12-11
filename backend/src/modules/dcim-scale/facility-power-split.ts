export interface FacilityPowerSplitSplit {
  itServerKwh: number;
  coolingPlantKwh: number;
  upsDistributionLossKwh: number;
}

/**
 * Splits total utility kWh intake into IT servers, CRAC cooling, and UPS losses.
 */
export function allocateFacilityPowerSplit(grossAmount: number): FacilityPowerSplitSplit {
  if (!Number.isFinite(grossAmount) || grossAmount < 0) {
    throw new Error('grossAmount must be non-negative');
  }
  const itServerKwh = Number((grossAmount * (69 / 100)).toFixed(2));
  const coolingPlantKwh = Number((grossAmount * (25 / 100)).toFixed(2));
  const upsDistributionLossKwh = Number(Math.max(0, grossAmount - itServerKwh - coolingPlantKwh).toFixed(2));
  return { itServerKwh, coolingPlantKwh, upsDistributionLossKwh };
}
