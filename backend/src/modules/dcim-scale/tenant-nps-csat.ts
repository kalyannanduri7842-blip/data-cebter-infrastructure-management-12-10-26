export interface TenantNpsCsatKpi {
  satisfiedReviews: number;
  totalReviews: number;
  ratePct: number;
  meetsTarget: boolean;
}

/**
 * Tracks favorable facility SLA reviews across tenant portal feedback.
 */
export function computeTenantNpsCsat(satisfiedReviews: number, totalReviews: number): TenantNpsCsatKpi {
  if (satisfiedReviews < 0 || totalReviews <= 0) {
    throw new Error('satisfiedReviews must be non-negative and totalReviews strictly positive');
  }
  const ratePct = Number(((satisfiedReviews / totalReviews) * 100).toFixed(2));
  return {
    satisfiedReviews,
    totalReviews,
    ratePct,
    meetsTarget: ratePct >= 90,
  };
}
