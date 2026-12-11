import { evaluateRackFloorLoading } from '../../modules/dcim-scale/rack-floor-loading';

describe('evaluateRackFloorLoading', () => {
  it('classifies NORMAL, WARNING (>= 1100), and CRITICAL (>= 1350) kg', () => {
    expect(evaluateRackFloorLoading(660.0).severity).toBe('NORMAL');
    expect(evaluateRackFloorLoading(1225.0).severity).toBe('WARNING');
    const crit = evaluateRackFloorLoading(1620.0);
    expect(crit.severity).toBe('CRITICAL');
    expect(crit.actionRequired).toBe(true);
  });

  it('rejects negative or non-finite readings', () => {
    expect(() => evaluateRackFloorLoading(-1)).toThrow('rackKg');
  });
});
