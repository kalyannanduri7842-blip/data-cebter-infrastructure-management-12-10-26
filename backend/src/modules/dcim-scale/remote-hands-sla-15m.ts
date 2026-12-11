export interface RemoteHandsSla15mKpi {
  onTimeTickets: number;
  totalP1Tickets: number;
  ratePct: number;
  meetsTarget: boolean;
}

/**
 * Measures percentage of urgent P1 tickets picked up inside 15 mins.
 */
export function computeRemoteHandsSla15m(onTimeTickets: number, totalP1Tickets: number): RemoteHandsSla15mKpi {
  if (onTimeTickets < 0 || totalP1Tickets <= 0) {
    throw new Error('onTimeTickets must be non-negative and totalP1Tickets strictly positive');
  }
  const ratePct = Number(((onTimeTickets / totalP1Tickets) * 100).toFixed(2));
  return {
    onTimeTickets,
    totalP1Tickets,
    ratePct,
    meetsTarget: ratePct >= 96,
  };
}
