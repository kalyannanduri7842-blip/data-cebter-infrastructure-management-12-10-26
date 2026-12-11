import { calculateAuditSoc2Walkthru } from '../../modules/dcim-scale/audit-soc2-walkthru';

describe('calculateAuditSoc2Walkthru', () => {
  it('waives allowance up to 4 and calculates billable overage', () => {
    expect(calculateAuditSoc2Walkthru(4).netPayable).toBe(0);
    const billed = calculateAuditSoc2Walkthru(14);
    expect(billed.billableUnits).toBe(10);
    expect(billed.netPayable).toBe(23600.0);
  });

  it('guards against negative inputs', () => {
    expect(() => calculateAuditSoc2Walkthru(-5)).toThrow('auditHours');
  });
});
