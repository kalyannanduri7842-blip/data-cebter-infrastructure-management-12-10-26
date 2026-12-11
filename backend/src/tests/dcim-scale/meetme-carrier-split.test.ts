import { allocateMeetmeCarrierSplit } from '../../modules/dcim-scale/meetme-carrier-split';

describe('allocateMeetmeCarrierSplit', () => {
  it('allocates 72%/12% and residual cleanly with penny-exact sum', () => {
    expect(allocateMeetmeCarrierSplit(1000)).toEqual({
      facilityNetMrrInr: 720.0,
      trayPathwayInr: 120.0,
      nocOpsInr: 160.0,
    });
  });

  it('rejects negative gross amount', () => {
    expect(() => allocateMeetmeCarrierSplit(-1)).toThrow('grossAmount');
  });
});
