export interface ChangeMopSuccessKpi {
  cleanMops: number;
  executedMops: number;
  ratePct: number;
  meetsTarget: boolean;
}

/**
 * Tracks high-risk electrical/cooling MOPs executed without incident.
 */
export function computeChangeMopSuccess(cleanMops: number, executedMops: number): ChangeMopSuccessKpi {
  if (cleanMops < 0 || executedMops <= 0) {
    throw new Error('cleanMops must be non-negative and executedMops strictly positive');
  }
  const ratePct = Number(((cleanMops / executedMops) * 100).toFixed(2));
  return {
    cleanMops,
    executedMops,
    ratePct,
    meetsTarget: ratePct >= 99,
  };
}
