import { allocateHeatReuseDistrict } from '../../modules/dcim-scale/heat-reuse-district';

describe('allocateHeatReuseDistrict', () => {
  it('allocates 45%/25% and residual cleanly with penny-exact sum', () => {
    expect(allocateHeatReuseDistrict(1000)).toEqual({
      campusHeatOffsetInr: 450.0,
      heatExchangerOpsInr: 250.0,
      esgCreditMarginInr: 300.0,
    });
  });

  it('rejects negative gross amount', () => {
    expect(() => allocateHeatReuseDistrict(-1)).toThrow('grossAmount');
  });
});
