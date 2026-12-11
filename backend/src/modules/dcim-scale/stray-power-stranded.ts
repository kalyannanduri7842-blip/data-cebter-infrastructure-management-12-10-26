export interface StrayPowerStrandedKpi {
  strandedKw: number;
  totalUpsKw: number;
  ratePct: number;
  meetsTarget: boolean;
}

/**
 * Monitors unallocatable stranded kW capacity below 8% ceiling.
 */
export function computeStrayPowerStranded(strandedKw: number, totalUpsKw: number): StrayPowerStrandedKpi {
  if (strandedKw < 0 || totalUpsKw <= 0) {
    throw new Error('strandedKw must be non-negative and totalUpsKw strictly positive');
  }
  const ratePct = Number(((strandedKw / totalUpsKw) * 100).toFixed(2));
  return {
    strandedKw,
    totalUpsKw,
    ratePct,
    meetsTarget: ratePct <= 8,
  };
}
