import { evaluateChilledWaterLoopDt } from '../../modules/dcim-scale/chilled-water-loop-dt';

describe('evaluateChilledWaterLoopDt', () => {
  it('classifies NORMAL, WARNING (<= 4.5), and CRITICAL (<= 2.5) C', () => {
    expect(evaluateChilledWaterLoopDt(6.3).severity).toBe('NORMAL');
    expect(evaluateChilledWaterLoopDt(3.5).severity).toBe('WARNING');
    const crit = evaluateChilledWaterLoopDt(1.75);
    expect(crit.severity).toBe('CRITICAL');
    expect(crit.actionRequired).toBe(true);
  });

  it('rejects negative or non-finite readings', () => {
    expect(() => evaluateChilledWaterLoopDt(-1)).toThrow('deltaTC');
  });
});
