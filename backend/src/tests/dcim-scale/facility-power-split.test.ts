import { allocateFacilityPowerSplit } from '../../modules/dcim-scale/facility-power-split';

describe('allocateFacilityPowerSplit', () => {
  it('allocates 69%/25% and residual cleanly with penny-exact sum', () => {
    expect(allocateFacilityPowerSplit(1000)).toEqual({
      itServerKwh: 690.0,
      coolingPlantKwh: 250.0,
      upsDistributionLossKwh: 60.0,
    });
  });

  it('rejects negative gross amount', () => {
    expect(() => allocateFacilityPowerSplit(-1)).toThrow('grossAmount');
  });
});
