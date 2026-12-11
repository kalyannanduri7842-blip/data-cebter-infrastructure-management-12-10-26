import { allocateIso27001TierAudit } from '../../modules/dcim-scale/iso27001-tier-audit';

describe('allocateIso27001TierAudit', () => {
  it('allocates 40%/35% and residual cleanly with penny-exact sum', () => {
    expect(allocateIso27001TierAudit(1000)).toEqual({
      soc2Type2Inr: 400.0,
      iso27001AuditInr: 350.0,
      uptimeDesignReviewInr: 250.0,
    });
  });

  it('rejects negative gross amount', () => {
    expect(() => allocateIso27001TierAudit(-1)).toThrow('grossAmount');
  });
});
