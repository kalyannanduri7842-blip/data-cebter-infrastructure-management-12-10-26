import { evaluateOpticalSfpRxPower } from '../../modules/dcim-scale/optical-sfp-rx-power';

describe('evaluateOpticalSfpRxPower', () => {
  it('classifies NORMAL, WARNING (>= 11), and CRITICAL (>= 16) dB', () => {
    expect(evaluateOpticalSfpRxPower(6.6).severity).toBe('NORMAL');
    expect(evaluateOpticalSfpRxPower(13.5).severity).toBe('WARNING');
    const crit = evaluateOpticalSfpRxPower(19.2);
    expect(crit.severity).toBe('CRITICAL');
    expect(crit.actionRequired).toBe(true);
  });

  it('rejects negative or non-finite readings', () => {
    expect(() => evaluateOpticalSfpRxPower(-1)).toThrow('lossDb');
  });
});
