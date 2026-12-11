import { allocatePhysicalSocOpex } from '../../modules/dcim-scale/physical-soc-opex';

describe('allocatePhysicalSocOpex', () => {
  it('allocates 58%/22% and residual cleanly with penny-exact sum', () => {
    expect(allocatePhysicalSocOpex(1000)).toEqual({
      guardForceInr: 580.0,
      biometricSystemsInr: 220.0,
      cctvRetentionInr: 200.0,
    });
  });

  it('rejects negative gross amount', () => {
    expect(() => allocatePhysicalSocOpex(-1)).toThrow('grossAmount');
  });
});
