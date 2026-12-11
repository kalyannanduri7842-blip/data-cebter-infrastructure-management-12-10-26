import { evaluateTorSwitchBuffer } from '../../modules/dcim-scale/tor-switch-buffer';

describe('evaluateTorSwitchBuffer', () => {
  it('classifies NORMAL, WARNING (>= 100), and CRITICAL (>= 500) PPM', () => {
    expect(evaluateTorSwitchBuffer(60.0).severity).toBe('NORMAL');
    expect(evaluateTorSwitchBuffer(300.0).severity).toBe('WARNING');
    const crit = evaluateTorSwitchBuffer(600.0);
    expect(crit.severity).toBe('CRITICAL');
    expect(crit.actionRequired).toBe(true);
  });

  it('rejects negative or non-finite readings', () => {
    expect(() => evaluateTorSwitchBuffer(-1)).toThrow('dropPpm');
  });
});
