import { allocateStrandedCapexWriteoff } from '../../modules/dcim-scale/stranded-capex-writeoff';

describe('allocateStrandedCapexWriteoff', () => {
  it('allocates 22%/18% and residual cleanly with penny-exact sum', () => {
    expect(allocateStrandedCapexWriteoff(1000)).toEqual({
      dataWipeCertInr: 220.0,
      ewasteHaulageInr: 180.0,
      netScrapCreditInr: 600.0,
    });
  });

  it('rejects negative gross amount', () => {
    expect(() => allocateStrandedCapexWriteoff(-1)).toThrow('grossAmount');
  });
});
