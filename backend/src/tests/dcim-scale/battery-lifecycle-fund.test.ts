import { allocateBatteryLifecycleFund } from '../../modules/dcim-scale/battery-lifecycle-fund';

describe('allocateBatteryLifecycleFund', () => {
  it('allocates 74%/16% and residual cleanly with penny-exact sum', () => {
    expect(allocateBatteryLifecycleFund(1000)).toEqual({
      batteryCellFundInr: 740.0,
      bmsMonitoringInr: 160.0,
      hazmatRecycleInr: 100.0,
    });
  });

  it('rejects negative gross amount', () => {
    expect(() => allocateBatteryLifecycleFund(-1)).toThrow('grossAmount');
  });
});
