import { calculateStagingCageStorage } from '../../modules/dcim-scale/staging-cage-storage';

describe('calculateStagingCageStorage', () => {
  it('waives allowance up to 3 and calculates billable overage', () => {
    expect(calculateStagingCageStorage(3).netPayable).toBe(0);
    const billed = calculateStagingCageStorage(13);
    expect(billed.billableUnits).toBe(10);
    expect(billed.netPayable).toBe(14160.0);
  });

  it('guards against negative inputs', () => {
    expect(() => calculateStagingCageStorage(-5)).toThrow('palletDays');
  });
});
