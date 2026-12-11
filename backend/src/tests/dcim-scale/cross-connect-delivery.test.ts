import { computeCrossConnectDelivery } from '../../modules/dcim-scale/cross-connect-delivery';

describe('computeCrossConnectDelivery', () => {
  it('computes ratio KPI against 94% SLA benchmark', () => {
    expect(computeCrossConnectDelivery(98, 100).meetsTarget).toBe(true);
    expect(computeCrossConnectDelivery(86, 100).meetsTarget).toBe(false);
  });

  it('rejects zero or negative denominator', () => {
    expect(() => computeCrossConnectDelivery(10, 0)).toThrow('orderedPatches');
  });
});
