export interface StrandedCapexWriteoffSplit {
  dataWipeCertInr: number;
  ewasteHaulageInr: number;
  netScrapCreditInr: number;
}

/**
 * Allocates retired infra asset recovery across wipe, logistics, and net.
 */
export function allocateStrandedCapexWriteoff(grossAmount: number): StrandedCapexWriteoffSplit {
  if (!Number.isFinite(grossAmount) || grossAmount < 0) {
    throw new Error('grossAmount must be non-negative');
  }
  const dataWipeCertInr = Number((grossAmount * (22 / 100)).toFixed(2));
  const ewasteHaulageInr = Number((grossAmount * (18 / 100)).toFixed(2));
  const netScrapCreditInr = Number(Math.max(0, grossAmount - dataWipeCertInr - ewasteHaulageInr).toFixed(2));
  return { dataWipeCertInr, ewasteHaulageInr, netScrapCreditInr };
}
