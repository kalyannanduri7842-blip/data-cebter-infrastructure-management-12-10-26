import { calculateColocationKwOverage } from '../../modules/dcim-scale/colocation-kw-overage';

describe('calculateColocationKwOverage', () => {
  it('waives allowance up to 8 and calculates billable overage', () => {
    expect(calculateColocationKwOverage(8).netPayable).toBe(0);
    const billed = calculateColocationKwOverage(18);
    expect(billed.billableUnits).toBe(10);
    expect(billed.netPayable).toBe(14750.0);
  });

  it('guards against negative inputs', () => {
    expect(() => calculateColocationKwOverage(-5)).toThrow('kwUsed');
  });
});
