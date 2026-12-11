import { calculateNistDriveShredding } from '../../modules/dcim-scale/nist-drive-shredding';

describe('calculateNistDriveShredding', () => {
  it('waives allowance up to 0 and calculates billable overage', () => {
    expect(calculateNistDriveShredding(0).netPayable).toBe(0);
    const billed = calculateNistDriveShredding(10);
    expect(billed.billableUnits).toBe(10);
    expect(billed.netPayable).toBe(7670.0);
  });

  it('guards against negative inputs', () => {
    expect(() => calculateNistDriveShredding(-5)).toThrow('drivesShredded');
  });
});
