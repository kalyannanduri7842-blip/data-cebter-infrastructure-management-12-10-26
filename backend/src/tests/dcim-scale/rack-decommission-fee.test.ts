import { calculateRackDecommissionFee } from '../../modules/dcim-scale/rack-decommission-fee';

describe('calculateRackDecommissionFee', () => {
  it('waives allowance up to 0 and calculates billable overage', () => {
    expect(calculateRackDecommissionFee(0).netPayable).toBe(0);
    const billed = calculateRackDecommissionFee(10);
    expect(billed.billableUnits).toBe(10);
    expect(billed.netPayable).toBe(64900.0);
  });

  it('guards against negative inputs', () => {
    expect(() => calculateRackDecommissionFee(-5)).toThrow('racksExited');
  });
});
