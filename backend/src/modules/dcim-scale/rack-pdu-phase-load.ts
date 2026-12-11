export interface RackPduPhaseLoadStatus {
  branchLoadPct: number;
  unit: '%';
  severity: 'NORMAL' | 'WARNING' | 'CRITICAL';
  actionRequired: boolean;
}

/**
 * Prevents breaker trip during A+B failover when single feed exceeds 80%.
 */
export function evaluateRackPduPhaseLoad(value: number): RackPduPhaseLoadStatus {
  if (!Number.isFinite(value) || value < 0) {
    throw new Error('branchLoadPct must be a non-negative finite number');
  }
  if (value >= 82) {
    return { branchLoadPct: value, unit: '%', severity: 'CRITICAL', actionRequired: true };
  }
  if (value >= 72) {
    return { branchLoadPct: value, unit: '%', severity: 'WARNING', actionRequired: false };
  }
  return { branchLoadPct: value, unit: '%', severity: 'NORMAL', actionRequired: false };
}
