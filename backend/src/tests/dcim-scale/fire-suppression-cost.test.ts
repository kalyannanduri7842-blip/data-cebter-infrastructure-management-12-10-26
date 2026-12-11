import { allocateFireSuppressionCost } from '../../modules/dcim-scale/fire-suppression-cost';

describe('allocateFireSuppressionCost', () => {
  it('allocates 45%/35% and residual cleanly with penny-exact sum', () => {
    expect(allocateFireSuppressionCost(1000)).toEqual({
      cleanAgentStockInr: 450.0,
      vesdaCalibrationInr: 350.0,
      damperAuditInr: 200.0,
    });
  });

  it('rejects negative gross amount', () => {
    expect(() => allocateFireSuppressionCost(-1)).toThrow('grossAmount');
  });
});
