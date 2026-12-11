import { computeRemoteHandsSla15m } from '../../modules/dcim-scale/remote-hands-sla-15m';

describe('computeRemoteHandsSla15m', () => {
  it('computes ratio KPI against 96% SLA benchmark', () => {
    expect(computeRemoteHandsSla15m(100.0, 100).meetsTarget).toBe(true);
    expect(computeRemoteHandsSla15m(88, 100).meetsTarget).toBe(false);
  });

  it('rejects zero or negative denominator', () => {
    expect(() => computeRemoteHandsSla15m(10, 0)).toThrow('totalP1Tickets');
  });
});
