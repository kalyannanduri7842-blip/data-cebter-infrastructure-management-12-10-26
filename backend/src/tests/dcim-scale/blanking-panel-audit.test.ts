import { computeBlankingPanelAudit } from '../../modules/dcim-scale/blanking-panel-audit';

describe('computeBlankingPanelAudit', () => {
  it('computes ratio KPI against 94% SLA benchmark', () => {
    expect(computeBlankingPanelAudit(98, 100).meetsTarget).toBe(true);
    expect(computeBlankingPanelAudit(86, 100).meetsTarget).toBe(false);
  });

  it('rejects zero or negative denominator', () => {
    expect(() => computeBlankingPanelAudit(10, 0)).toThrow('auditedRacks');
  });
});
