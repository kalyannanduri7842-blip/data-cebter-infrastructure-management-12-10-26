import { allocatePpaEnergySourcing } from '../../modules/dcim-scale/ppa-energy-sourcing';

describe('allocatePpaEnergySourcing', () => {
  it('allocates 40%/35% and residual cleanly with penny-exact sum', () => {
    expect(allocatePpaEnergySourcing(1000)).toEqual({
      solarPpaMwh: 400.0,
      windPpaMwh: 350.0,
      gridPeakingMwh: 250.0,
    });
  });

  it('rejects negative gross amount', () => {
    expect(() => allocatePpaEnergySourcing(-1)).toThrow('grossAmount');
  });
});
