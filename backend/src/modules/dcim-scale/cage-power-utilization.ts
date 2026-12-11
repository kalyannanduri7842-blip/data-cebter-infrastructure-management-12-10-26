export interface CagePowerUtilizationKpi {
  actualDrawKw: number;
  contractedKw: number;
  ratePct: number;
  meetsTarget: boolean;
}

/**
 * Tracks metered customer IT kW load vs contracted committed kW.
 */
export function computeCagePowerUtilization(actualDrawKw: number, contractedKw: number): CagePowerUtilizationKpi {
  if (actualDrawKw < 0 || contractedKw <= 0) {
    throw new Error('actualDrawKw must be non-negative and contractedKw strictly positive');
  }
  const ratePct = Number(((actualDrawKw / contractedKw) * 100).toFixed(2));
  return {
    actualDrawKw,
    contractedKw,
    ratePct,
    meetsTarget: ratePct >= 68,
  };
}
