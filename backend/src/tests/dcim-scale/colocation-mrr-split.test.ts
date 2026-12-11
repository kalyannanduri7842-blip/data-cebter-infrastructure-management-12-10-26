import { allocateColocationMrrSplit } from '../../modules/dcim-scale/colocation-mrr-split';

describe('allocateColocationMrrSplit', () => {
  it('allocates 52%/34% and residual cleanly with penny-exact sum', () => {
    expect(allocateColocationMrrSplit(1000)).toEqual({
      powerAllocationInr: 520.0,
      whitespaceLeaseInr: 340.0,
      networkInterconnectInr: 140.0,
    });
  });

  it('rejects negative gross amount', () => {
    expect(() => allocateColocationMrrSplit(-1)).toThrow('grossAmount');
  });
});
