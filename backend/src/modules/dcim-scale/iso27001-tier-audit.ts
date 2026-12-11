export interface Iso27001TierAuditSplit {
  soc2Type2Inr: number;
  iso27001AuditInr: number;
  uptimeDesignReviewInr: number;
}

/**
 * Splits annual compliance certification fees across SOC2, ISO, and Uptime.
 */
export function allocateIso27001TierAudit(grossAmount: number): Iso27001TierAuditSplit {
  if (!Number.isFinite(grossAmount) || grossAmount < 0) {
    throw new Error('grossAmount must be non-negative');
  }
  const soc2Type2Inr = Number((grossAmount * (40 / 100)).toFixed(2));
  const iso27001AuditInr = Number((grossAmount * (35 / 100)).toFixed(2));
  const uptimeDesignReviewInr = Number(Math.max(0, grossAmount - soc2Type2Inr - iso27001AuditInr).toFixed(2));
  return { soc2Type2Inr, iso27001AuditInr, uptimeDesignReviewInr };
}
