import { evaluateRaisedFloorLeak } from '../../modules/dcim-scale/raised-floor-leak';

describe('evaluateRaisedFloorLeak', () => {
  it('classifies NORMAL, WARNING (>= 1), and CRITICAL (>= 3) m', () => {
    expect(evaluateRaisedFloorLeak(0.6).severity).toBe('NORMAL');
    expect(evaluateRaisedFloorLeak(2.0).severity).toBe('WARNING');
    const crit = evaluateRaisedFloorLeak(3.6);
    expect(crit.severity).toBe('CRITICAL');
    expect(crit.actionRequired).toBe(true);
  });

  it('rejects negative or non-finite readings', () => {
    expect(() => evaluateRaisedFloorLeak(-1)).toThrow('leakMeters');
  });
});
