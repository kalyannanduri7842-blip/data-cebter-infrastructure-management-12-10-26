export interface BatteryLifecycleFundSplit {
  batteryCellFundInr: number;
  bmsMonitoringInr: number;
  hazmatRecycleInr: number;
}

/**
 * Allocates monthly battery replacement reserve into cells, BMS, and recycling.
 */
export function allocateBatteryLifecycleFund(grossAmount: number): BatteryLifecycleFundSplit {
  if (!Number.isFinite(grossAmount) || grossAmount < 0) {
    throw new Error('grossAmount must be non-negative');
  }
  const batteryCellFundInr = Number((grossAmount * (74 / 100)).toFixed(2));
  const bmsMonitoringInr = Number((grossAmount * (16 / 100)).toFixed(2));
  const hazmatRecycleInr = Number(Math.max(0, grossAmount - batteryCellFundInr - bmsMonitoringInr).toFixed(2));
  return { batteryCellFundInr, bmsMonitoringInr, hazmatRecycleInr };
}
