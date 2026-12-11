export interface AlertNoiseDedupeKpi {
  suppressedAlerts: number;
  rawEvents: number;
  ratePct: number;
  meetsTarget: boolean;
}

/**
 * Measures noisy cascading alerts deduplicated prior to SOC paging.
 */
export function computeAlertNoiseDedupe(suppressedAlerts: number, rawEvents: number): AlertNoiseDedupeKpi {
  if (suppressedAlerts < 0 || rawEvents <= 0) {
    throw new Error('suppressedAlerts must be non-negative and rawEvents strictly positive');
  }
  const ratePct = Number(((suppressedAlerts / rawEvents) * 100).toFixed(2));
  return {
    suppressedAlerts,
    rawEvents,
    ratePct,
    meetsTarget: ratePct >= 65,
  };
}
