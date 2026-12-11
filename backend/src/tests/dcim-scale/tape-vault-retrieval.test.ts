import { calculateTapeVaultRetrieval } from '../../modules/dcim-scale/tape-vault-retrieval';

describe('calculateTapeVaultRetrieval', () => {
  it('waives allowance up to 1 and calculates billable overage', () => {
    expect(calculateTapeVaultRetrieval(1).netPayable).toBe(0);
    const billed = calculateTapeVaultRetrieval(11);
    expect(billed.billableUnits).toBe(10);
    expect(billed.netPayable).toBe(21240.0);
  });

  it('guards against negative inputs', () => {
    expect(() => calculateTapeVaultRetrieval(-5)).toThrow('recalls');
  });
});
