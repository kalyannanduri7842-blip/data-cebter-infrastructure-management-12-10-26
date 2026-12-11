import { calculateLiquidCoolantTopup } from '../../modules/dcim-scale/liquid-coolant-topup';

describe('calculateLiquidCoolantTopup', () => {
  it('waives allowance up to 2 and calculates billable overage', () => {
    expect(calculateLiquidCoolantTopup(2).netPayable).toBe(0);
    const billed = calculateLiquidCoolantTopup(12);
    expect(billed.billableUnits).toBe(10);
    expect(billed.netPayable).toBe(16520.0);
  });

  it('guards against negative inputs', () => {
    expect(() => calculateLiquidCoolantTopup(-5)).toThrow('litersAdded');
  });
});
