import { calculateAfterhoursEscortFee } from '../../modules/dcim-scale/afterhours-escort-fee';

describe('calculateAfterhoursEscortFee', () => {
  it('waives allowance up to 0 and calculates billable overage', () => {
    expect(calculateAfterhoursEscortFee(0).netPayable).toBe(0);
    const billed = calculateAfterhoursEscortFee(10);
    expect(billed.billableUnits).toBe(10);
    expect(billed.netPayable).toBe(12980.0);
  });

  it('guards against negative inputs', () => {
    expect(() => calculateAfterhoursEscortFee(-5)).toThrow('hours');
  });
});
