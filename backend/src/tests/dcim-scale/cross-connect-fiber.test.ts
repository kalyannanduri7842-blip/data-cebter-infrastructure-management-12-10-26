import { calculateCrossConnectFiber } from '../../modules/dcim-scale/cross-connect-fiber';

describe('calculateCrossConnectFiber', () => {
  it('waives allowance up to 2 and calculates billable overage', () => {
    expect(calculateCrossConnectFiber(2).netPayable).toBe(0);
    const billed = calculateCrossConnectFiber(12);
    expect(billed.billableUnits).toBe(10);
    expect(billed.netPayable).toBe(76700.0);
  });

  it('guards against negative inputs', () => {
    expect(() => calculateCrossConnectFiber(-5)).toThrow('crossConnects');
  });
});
