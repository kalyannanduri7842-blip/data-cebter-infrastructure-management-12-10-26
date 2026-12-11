import { allocateDcCapexFitoutSplit } from '../../modules/dcim-scale/dc-capex-fitout-split';

describe('allocateDcCapexFitoutSplit', () => {
  it('allocates 48%/34% and residual cleanly with penny-exact sum', () => {
    expect(allocateDcCapexFitoutSplit(1000)).toEqual({
      powerUpsGenCapexInr: 480.0,
      chillerCracCapexInr: 340.0,
      racksAndSecurityInr: 180.0,
    });
  });

  it('rejects negative gross amount', () => {
    expect(() => allocateDcCapexFitoutSplit(-1)).toThrow('grossAmount');
  });
});
