export interface TenantSlaCreditPoolSplit {
  powerBusReserveInr: number;
  thermalSlaReserveInr: number;
  networkSlaReserveInr: number;
}

/**
 * Allocates SLA risk reserve across power bus, ASHRAE thermal, and BGP outage.
 */
export function allocateTenantSlaCreditPool(grossAmount: number): TenantSlaCreditPoolSplit {
  if (!Number.isFinite(grossAmount) || grossAmount < 0) {
    throw new Error('grossAmount must be non-negative');
  }
  const powerBusReserveInr = Number((grossAmount * (50 / 100)).toFixed(2));
  const thermalSlaReserveInr = Number((grossAmount * (30 / 100)).toFixed(2));
  const networkSlaReserveInr = Number(Math.max(0, grossAmount - powerBusReserveInr - thermalSlaReserveInr).toFixed(2));
  return { powerBusReserveInr, thermalSlaReserveInr, networkSlaReserveInr };
}
