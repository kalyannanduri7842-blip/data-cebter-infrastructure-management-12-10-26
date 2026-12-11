export interface FireSuppressionCostSplit {
  cleanAgentStockInr: number;
  vesdaCalibrationInr: number;
  damperAuditInr: number;
}

/**
 * Splits annual fire safety opex across FM-200 cylinders, VESDA, and dampers.
 */
export function allocateFireSuppressionCost(grossAmount: number): FireSuppressionCostSplit {
  if (!Number.isFinite(grossAmount) || grossAmount < 0) {
    throw new Error('grossAmount must be non-negative');
  }
  const cleanAgentStockInr = Number((grossAmount * (45 / 100)).toFixed(2));
  const vesdaCalibrationInr = Number((grossAmount * (35 / 100)).toFixed(2));
  const damperAuditInr = Number(Math.max(0, grossAmount - cleanAgentStockInr - vesdaCalibrationInr).toFixed(2));
  return { cleanAgentStockInr, vesdaCalibrationInr, damperAuditInr };
}
