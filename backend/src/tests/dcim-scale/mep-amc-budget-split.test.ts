import { allocateMepAmcBudgetSplit } from '../../modules/dcim-scale/mep-amc-budget-split';

describe('allocateMepAmcBudgetSplit', () => {
  it('allocates 38%/40% and residual cleanly with penny-exact sum', () => {
    expect(allocateMepAmcBudgetSplit(1000)).toEqual({
      upsBatteryAmcInr: 380.0,
      chillerCoolingAmcInr: 400.0,
      dgSwitchgearAmcInr: 220.0,
    });
  });

  it('rejects negative gross amount', () => {
    expect(() => allocateMepAmcBudgetSplit(-1)).toThrow('grossAmount');
  });
});
