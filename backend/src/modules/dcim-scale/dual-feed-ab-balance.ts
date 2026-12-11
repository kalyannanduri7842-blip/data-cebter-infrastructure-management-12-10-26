export interface DualFeedAbBalanceKpi {
  balancedCabinets: number;
  totalCabinets: number;
  ratePct: number;
  meetsTarget: boolean;
}

/**
 * Tracks cabinets keeping A+B phase loads balanced under 45% each.
 */
export function computeDualFeedAbBalance(balancedCabinets: number, totalCabinets: number): DualFeedAbBalanceKpi {
  if (balancedCabinets < 0 || totalCabinets <= 0) {
    throw new Error('balancedCabinets must be non-negative and totalCabinets strictly positive');
  }
  const ratePct = Number(((balancedCabinets / totalCabinets) * 100).toFixed(2));
  return {
    balancedCabinets,
    totalCabinets,
    ratePct,
    meetsTarget: ratePct >= 90,
  };
}
