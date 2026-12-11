import { computeDcieEnergyEfficiency } from '../../modules/dcim-scale/dcie-energy-efficiency';

describe('computeDcieEnergyEfficiency', () => {
  it('computes ratio KPI against 70% SLA benchmark', () => {
    expect(computeDcieEnergyEfficiency(74, 100).meetsTarget).toBe(true);
    expect(computeDcieEnergyEfficiency(62, 100).meetsTarget).toBe(false);
  });

  it('rejects zero or negative denominator', () => {
    expect(() => computeDcieEnergyEfficiency(10, 0)).toThrow('totalFacilityKw');
  });
});
