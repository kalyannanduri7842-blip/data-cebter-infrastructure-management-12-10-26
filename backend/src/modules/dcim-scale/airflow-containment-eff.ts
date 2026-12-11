export interface AirflowContainmentEffKpi {
  compliantRacks: number;
  monitoredRacks: number;
  ratePct: number;
  meetsTarget: boolean;
}

/**
 * Measures rack intake compliance within ASHRAE recommended band.
 */
export function computeAirflowContainmentEff(compliantRacks: number, monitoredRacks: number): AirflowContainmentEffKpi {
  if (compliantRacks < 0 || monitoredRacks <= 0) {
    throw new Error('compliantRacks must be non-negative and monitoredRacks strictly positive');
  }
  const ratePct = Number(((compliantRacks / monitoredRacks) * 100).toFixed(2));
  return {
    compliantRacks,
    monitoredRacks,
    ratePct,
    meetsTarget: ratePct >= 95,
  };
}
