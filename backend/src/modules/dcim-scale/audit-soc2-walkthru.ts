export interface AuditSoc2WalkthruBill {
  auditHours: number;
  billableUnits: number;
  grossCharge: number;
  netPayable: number;
}

/**
 * Bills compliance tour hours beyond 4 annual included hours.
 */
export function calculateAuditSoc2Walkthru(units: number, customRate = 2000): AuditSoc2WalkthruBill {
  if (!Number.isFinite(units) || units < 0 || customRate < 0) {
    throw new Error('auditHours and rate must be non-negative');
  }
  const billableUnits = Number(Math.max(0, units - 4).toFixed(2));
  const grossCharge = Number((billableUnits * customRate * (1 + 18 / 100)).toFixed(2));
  const cappedTotal = grossCharge;
  return {
    auditHours: units,
    billableUnits,
    grossCharge,
    netPayable: Number(cappedTotal.toFixed(2)),
  };
}
