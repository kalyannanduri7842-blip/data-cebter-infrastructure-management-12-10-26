import { evaluateLiquidDlcManifold } from '../../modules/dcim-scale/liquid-dlc-manifold';

describe('evaluateLiquidDlcManifold', () => {
  it('classifies NORMAL, WARNING (>= 25), and CRITICAL (>= 45) kPa', () => {
    expect(evaluateLiquidDlcManifold(15.0).severity).toBe('NORMAL');
    expect(evaluateLiquidDlcManifold(35.0).severity).toBe('WARNING');
    const crit = evaluateLiquidDlcManifold(54.0);
    expect(crit.severity).toBe('CRITICAL');
    expect(crit.actionRequired).toBe(true);
  });

  it('rejects negative or non-finite readings', () => {
    expect(() => evaluateLiquidDlcManifold(-1)).toThrow('dropKpa');
  });
});
