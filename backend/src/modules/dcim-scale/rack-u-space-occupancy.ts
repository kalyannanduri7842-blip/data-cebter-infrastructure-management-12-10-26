export interface RackUSpaceOccupancyKpi {
  occupiedUs: number;
  totalRackUs: number;
  ratePct: number;
  meetsTarget: boolean;
}

/**
 * Tracks occupied rack units against total commissioned U-slots.
 */
export function computeRackUSpaceOccupancy(occupiedUs: number, totalRackUs: number): RackUSpaceOccupancyKpi {
  if (occupiedUs < 0 || totalRackUs <= 0) {
    throw new Error('occupiedUs must be non-negative and totalRackUs strictly positive');
  }
  const ratePct = Number(((occupiedUs / totalRackUs) * 100).toFixed(2));
  return {
    occupiedUs,
    totalRackUs,
    ratePct,
    meetsTarget: ratePct >= 72,
  };
}
