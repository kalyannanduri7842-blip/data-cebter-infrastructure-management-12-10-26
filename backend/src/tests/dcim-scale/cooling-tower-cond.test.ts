import { evaluateCoolingTowerCond } from '../../modules/dcim-scale/cooling-tower-cond';

describe('evaluateCoolingTowerCond', () => {
  it('classifies NORMAL, WARNING (>= 1400), and CRITICAL (>= 1900) uS/cm', () => {
    expect(evaluateCoolingTowerCond(840.0).severity).toBe('NORMAL');
    expect(evaluateCoolingTowerCond(1650.0).severity).toBe('WARNING');
    const crit = evaluateCoolingTowerCond(2280.0);
    expect(crit.severity).toBe('CRITICAL');
    expect(crit.actionRequired).toBe(true);
  });

  it('rejects negative or non-finite readings', () => {
    expect(() => evaluateCoolingTowerCond(-1)).toThrow('condUsCm');
  });
});
