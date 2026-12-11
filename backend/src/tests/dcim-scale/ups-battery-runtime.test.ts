import { evaluateUpsBatteryRuntime } from '../../modules/dcim-scale/ups-battery-runtime';

describe('evaluateUpsBatteryRuntime', () => {
  it('classifies NORMAL, WARNING (<= 12), and CRITICAL (<= 6) mins', () => {
    expect(evaluateUpsBatteryRuntime(16.8).severity).toBe('NORMAL');
    expect(evaluateUpsBatteryRuntime(9.0).severity).toBe('WARNING');
    const crit = evaluateUpsBatteryRuntime(4.2);
    expect(crit.severity).toBe('CRITICAL');
    expect(crit.actionRequired).toBe(true);
  });

  it('rejects negative or non-finite readings', () => {
    expect(() => evaluateUpsBatteryRuntime(-1)).toThrow('runtimeMins');
  });
});
