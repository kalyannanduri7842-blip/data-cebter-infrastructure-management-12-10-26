import { evaluateHotAisleExhaustTemp } from '../../modules/dcim-scale/hot-aisle-exhaust-temp';

describe('evaluateHotAisleExhaustTemp', () => {
  it('classifies NORMAL, WARNING (>= 40), and CRITICAL (>= 48) C', () => {
    expect(evaluateHotAisleExhaustTemp(24.0).severity).toBe('NORMAL');
    expect(evaluateHotAisleExhaustTemp(44.0).severity).toBe('WARNING');
    const crit = evaluateHotAisleExhaustTemp(57.6);
    expect(crit.severity).toBe('CRITICAL');
    expect(crit.actionRequired).toBe(true);
  });

  it('rejects negative or non-finite readings', () => {
    expect(() => evaluateHotAisleExhaustTemp(-1)).toThrow('exhaustTempC');
  });
});
