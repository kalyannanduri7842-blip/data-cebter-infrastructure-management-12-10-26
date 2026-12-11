import { calculateKvmCrashcartHire } from '../../modules/dcim-scale/kvm-crashcart-hire';

describe('calculateKvmCrashcartHire', () => {
  it('waives allowance up to 1 and calculates billable overage', () => {
    expect(calculateKvmCrashcartHire(1).netPayable).toBe(0);
    const billed = calculateKvmCrashcartHire(11);
    expect(billed.billableUnits).toBe(10);
    expect(billed.netPayable).toBe(10620.0);
  });

  it('guards against negative inputs', () => {
    expect(() => calculateKvmCrashcartHire(-5)).toThrow('days');
  });
});
