import { allocateChillerWaterOpex } from '../../modules/dcim-scale/chiller-water-opex';

describe('allocateChillerWaterOpex', () => {
  it('allocates 28%/44% and residual cleanly with penny-exact sum', () => {
    expect(allocateChillerWaterOpex(1000)).toEqual({
      biocideChemicalsInr: 280.0,
      makeupWaterInr: 440.0,
      condenserPumpKwhInr: 280.0,
    });
  });

  it('rejects negative gross amount', () => {
    expect(() => allocateChillerWaterOpex(-1)).toThrow('grossAmount');
  });
});
