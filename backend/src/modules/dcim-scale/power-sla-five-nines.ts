export interface PowerSlaFiveNinesKpi {
  uptimeMins: number;
  totalMins: number;
  ratePct: number;
  meetsTarget: boolean;
}

/**
 * Measures uninterrupted conditioned bus minutes across total period.
 */
export function computePowerSlaFiveNines(uptimeMins: number, totalMins: number): PowerSlaFiveNinesKpi {
  if (uptimeMins < 0 || totalMins <= 0) {
    throw new Error('uptimeMins must be non-negative and totalMins strictly positive');
  }
  const ratePct = Number(((uptimeMins / totalMins) * 100).toFixed(2));
  return {
    uptimeMins,
    totalMins,
    ratePct,
    meetsTarget: ratePct >= 99.9,
  };
}
