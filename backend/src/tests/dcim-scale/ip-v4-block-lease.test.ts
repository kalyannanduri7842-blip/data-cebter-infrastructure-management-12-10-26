import { calculateIpV4BlockLease } from '../../modules/dcim-scale/ip-v4-block-lease';

describe('calculateIpV4BlockLease', () => {
  it('waives allowance up to 8 and calculates billable overage', () => {
    expect(calculateIpV4BlockLease(8).netPayable).toBe(0);
    const billed = calculateIpV4BlockLease(18);
    expect(billed.billableUnits).toBe(10);
    expect(billed.netPayable).toBe(2596.0);
  });

  it('guards against negative inputs', () => {
    expect(() => calculateIpV4BlockLease(-5)).toThrow('extraIps');
  });
});
