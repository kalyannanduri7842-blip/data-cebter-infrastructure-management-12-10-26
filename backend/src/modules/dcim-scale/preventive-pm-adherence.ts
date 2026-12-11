export interface PreventivePmAdherenceKpi {
  completedPms: number;
  scheduledPms: number;
  ratePct: number;
  meetsTarget: boolean;
}

/**
 * Tracks scheduled MEP PM tasks completed on calendar due date.
 */
export function computePreventivePmAdherence(completedPms: number, scheduledPms: number): PreventivePmAdherenceKpi {
  if (completedPms < 0 || scheduledPms <= 0) {
    throw new Error('completedPms must be non-negative and scheduledPms strictly positive');
  }
  const ratePct = Number(((completedPms / scheduledPms) * 100).toFixed(2));
  return {
    completedPms,
    scheduledPms,
    ratePct,
    meetsTarget: ratePct >= 98,
  };
}
