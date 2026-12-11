export interface IncidentMttrTargetKpi {
  resolvedIn30m: number;
  totalSev1: number;
  ratePct: number;
  meetsTarget: boolean;
}

/**
 * Tracks critical MEP incidents stabilized within 30-min SLA.
 */
export function computeIncidentMttrTarget(resolvedIn30m: number, totalSev1: number): IncidentMttrTargetKpi {
  if (resolvedIn30m < 0 || totalSev1 <= 0) {
    throw new Error('resolvedIn30m must be non-negative and totalSev1 strictly positive');
  }
  const ratePct = Number(((resolvedIn30m / totalSev1) * 100).toFixed(2));
  return {
    resolvedIn30m,
    totalSev1,
    ratePct,
    meetsTarget: ratePct >= 92,
  };
}
