export interface PpaEnergySourcingSplit {
  solarPpaMwh: number;
  windPpaMwh: number;
  gridPeakingMwh: number;
}

/**
 * Allocates annual data center MWh sourcing across solar, wind, and grid.
 */
export function allocatePpaEnergySourcing(grossAmount: number): PpaEnergySourcingSplit {
  if (!Number.isFinite(grossAmount) || grossAmount < 0) {
    throw new Error('grossAmount must be non-negative');
  }
  const solarPpaMwh = Number((grossAmount * (40 / 100)).toFixed(2));
  const windPpaMwh = Number((grossAmount * (35 / 100)).toFixed(2));
  const gridPeakingMwh = Number(Math.max(0, grossAmount - solarPpaMwh - windPpaMwh).toFixed(2));
  return { solarPpaMwh, windPpaMwh, gridPeakingMwh };
}
