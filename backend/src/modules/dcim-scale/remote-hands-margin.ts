export interface RemoteHandsMarginSplit {
  engineerLaborInr: number;
  calibrationToolsInr: number;
  servicesMarginInr: number;
}

/**
 * Splits customer Remote Hands billings across technician pay, tools, and net.
 */
export function allocateRemoteHandsMargin(grossAmount: number): RemoteHandsMarginSplit {
  if (!Number.isFinite(grossAmount) || grossAmount < 0) {
    throw new Error('grossAmount must be non-negative');
  }
  const engineerLaborInr = Number((grossAmount * (52 / 100)).toFixed(2));
  const calibrationToolsInr = Number((grossAmount * (13 / 100)).toFixed(2));
  const servicesMarginInr = Number(Math.max(0, grossAmount - engineerLaborInr - calibrationToolsInr).toFixed(2));
  return { engineerLaborInr, calibrationToolsInr, servicesMarginInr };
}
