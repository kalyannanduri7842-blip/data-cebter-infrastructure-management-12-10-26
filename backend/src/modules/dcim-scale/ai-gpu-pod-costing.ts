export interface AiGpuPodCostingSplit {
  utilityPowerInr: number;
  liquidCoolingOpsInr: number;
  podSupportInr: number;
}

/**
 * Splits pod opex across utility kW, direct liquid cooling, and smart hands.
 */
export function allocateAiGpuPodCosting(grossAmount: number): AiGpuPodCostingSplit {
  if (!Number.isFinite(grossAmount) || grossAmount < 0) {
    throw new Error('grossAmount must be non-negative');
  }
  const utilityPowerInr = Number((grossAmount * (64 / 100)).toFixed(2));
  const liquidCoolingOpsInr = Number((grossAmount * (24 / 100)).toFixed(2));
  const podSupportInr = Number(Math.max(0, grossAmount - utilityPowerInr - liquidCoolingOpsInr).toFixed(2));
  return { utilityPowerInr, liquidCoolingOpsInr, podSupportInr };
}
