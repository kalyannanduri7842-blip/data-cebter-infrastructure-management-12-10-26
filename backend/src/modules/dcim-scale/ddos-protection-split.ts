export interface DdosProtectionSplitSplit {
  upstreamScrubInr: number;
  mitigationApplianceInr: number;
  socMonitoringInr: number;
}

/**
 * Allocates tenant DDoS protection fees into scrubbing cloud, appliance, and SOC.
 */
export function allocateDdosProtectionSplit(grossAmount: number): DdosProtectionSplitSplit {
  if (!Number.isFinite(grossAmount) || grossAmount < 0) {
    throw new Error('grossAmount must be non-negative');
  }
  const upstreamScrubInr = Number((grossAmount * (55 / 100)).toFixed(2));
  const mitigationApplianceInr = Number((grossAmount * (25 / 100)).toFixed(2));
  const socMonitoringInr = Number(Math.max(0, grossAmount - upstreamScrubInr - mitigationApplianceInr).toFixed(2));
  return { upstreamScrubInr, mitigationApplianceInr, socMonitoringInr };
}
