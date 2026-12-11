export interface ChillerWaterOpexSplit {
  biocideChemicalsInr: number;
  makeupWaterInr: number;
  condenserPumpKwhInr: number;
}

/**
 * Splits condenser water plant opex across chemicals, makeup water, and pumps.
 */
export function allocateChillerWaterOpex(grossAmount: number): ChillerWaterOpexSplit {
  if (!Number.isFinite(grossAmount) || grossAmount < 0) {
    throw new Error('grossAmount must be non-negative');
  }
  const biocideChemicalsInr = Number((grossAmount * (28 / 100)).toFixed(2));
  const makeupWaterInr = Number((grossAmount * (44 / 100)).toFixed(2));
  const condenserPumpKwhInr = Number(Math.max(0, grossAmount - biocideChemicalsInr - makeupWaterInr).toFixed(2));
  return { biocideChemicalsInr, makeupWaterInr, condenserPumpKwhInr };
}
