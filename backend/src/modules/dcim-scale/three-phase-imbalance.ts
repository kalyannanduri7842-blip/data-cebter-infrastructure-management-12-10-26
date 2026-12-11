export interface ThreePhaseImbalanceStatus {
  imbalancePct: number;
  unit: '%';
  severity: 'NORMAL' | 'WARNING' | 'CRITICAL';
  actionRequired: boolean;
}

/**
 * Flags neutral-conductor stress from uneven rack PDU phase wiring.
 */
export function evaluateThreePhaseImbalance(value: number): ThreePhaseImbalanceStatus {
  if (!Number.isFinite(value) || value < 0) {
    throw new Error('imbalancePct must be a non-negative finite number');
  }
  if (value >= 25) {
    return { imbalancePct: value, unit: '%', severity: 'CRITICAL', actionRequired: true };
  }
  if (value >= 15) {
    return { imbalancePct: value, unit: '%', severity: 'WARNING', actionRequired: false };
  }
  return { imbalancePct: value, unit: '%', severity: 'NORMAL', actionRequired: false };
}
