export interface DcieEnergyEfficiencyKpi {
  itPowerKw: number;
  totalFacilityKw: number;
  ratePct: number;
  meetsTarget: boolean;
}

/**
 * Measures percentage of facility power delivered cleanly to IT loads.
 */
export function computeDcieEnergyEfficiency(itPowerKw: number, totalFacilityKw: number): DcieEnergyEfficiencyKpi {
  if (itPowerKw < 0 || totalFacilityKw <= 0) {
    throw new Error('itPowerKw must be non-negative and totalFacilityKw strictly positive');
  }
  const ratePct = Number(((itPowerKw / totalFacilityKw) * 100).toFixed(2));
  return {
    itPowerKw,
    totalFacilityKw,
    ratePct,
    meetsTarget: ratePct >= 70,
  };
}
