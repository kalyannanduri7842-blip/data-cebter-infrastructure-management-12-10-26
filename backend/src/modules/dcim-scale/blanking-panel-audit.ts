export interface BlankingPanelAuditKpi {
  sealedRacks: number;
  auditedRacks: number;
  ratePct: number;
  meetsTarget: boolean;
}

/**
 * Measures open front rack spaces sealed to stop hot air recirculation.
 */
export function computeBlankingPanelAudit(sealedRacks: number, auditedRacks: number): BlankingPanelAuditKpi {
  if (sealedRacks < 0 || auditedRacks <= 0) {
    throw new Error('sealedRacks must be non-negative and auditedRacks strictly positive');
  }
  const ratePct = Number(((sealedRacks / auditedRacks) * 100).toFixed(2));
  return {
    sealedRacks,
    auditedRacks,
    ratePct,
    meetsTarget: ratePct >= 94,
  };
}
