export interface DcCapexFitoutSplitSplit {
  powerUpsGenCapexInr: number;
  chillerCracCapexInr: number;
  racksAndSecurityInr: number;
}

/**
 * Allocates data hall construction capex across electrical, cooling, and cages.
 */
export function allocateDcCapexFitoutSplit(grossAmount: number): DcCapexFitoutSplitSplit {
  if (!Number.isFinite(grossAmount) || grossAmount < 0) {
    throw new Error('grossAmount must be non-negative');
  }
  const powerUpsGenCapexInr = Number((grossAmount * (48 / 100)).toFixed(2));
  const chillerCracCapexInr = Number((grossAmount * (34 / 100)).toFixed(2));
  const racksAndSecurityInr = Number(Math.max(0, grossAmount - powerUpsGenCapexInr - chillerCracCapexInr).toFixed(2));
  return { powerUpsGenCapexInr, chillerCracCapexInr, racksAndSecurityInr };
}
