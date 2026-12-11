export interface WueWaterEfficiencyKpi {
  recycledWaterL: number;
  totalCoolingWaterL: number;
  ratePct: number;
  meetsTarget: boolean;
}

/**
 * Measures recycled greywater share in evaporative chiller makeup.
 */
export function computeWueWaterEfficiency(recycledWaterL: number, totalCoolingWaterL: number): WueWaterEfficiencyKpi {
  if (recycledWaterL < 0 || totalCoolingWaterL <= 0) {
    throw new Error('recycledWaterL must be non-negative and totalCoolingWaterL strictly positive');
  }
  const ratePct = Number(((recycledWaterL / totalCoolingWaterL) * 100).toFixed(2));
  return {
    recycledWaterL,
    totalCoolingWaterL,
    ratePct,
    meetsTarget: ratePct >= 50,
  };
}
