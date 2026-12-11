export interface MeetmeCarrierSplitSplit {
  facilityNetMrrInr: number;
  trayPathwayInr: number;
  nocOpsInr: number;
}

/**
 * Allocates cross-connect MRR across facility revenue, fiber trays, and NOC.
 */
export function allocateMeetmeCarrierSplit(grossAmount: number): MeetmeCarrierSplitSplit {
  if (!Number.isFinite(grossAmount) || grossAmount < 0) {
    throw new Error('grossAmount must be non-negative');
  }
  const facilityNetMrrInr = Number((grossAmount * (72 / 100)).toFixed(2));
  const trayPathwayInr = Number((grossAmount * (12 / 100)).toFixed(2));
  const nocOpsInr = Number(Math.max(0, grossAmount - facilityNetMrrInr - trayPathwayInr).toFixed(2));
  return { facilityNetMrrInr, trayPathwayInr, nocOpsInr };
}
