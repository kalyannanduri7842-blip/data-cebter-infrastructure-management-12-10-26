import { allocateRemoteHandsMargin } from '../../modules/dcim-scale/remote-hands-margin';

describe('allocateRemoteHandsMargin', () => {
  it('allocates 52%/13% and residual cleanly with penny-exact sum', () => {
    expect(allocateRemoteHandsMargin(1000)).toEqual({
      engineerLaborInr: 520.0,
      calibrationToolsInr: 130.0,
      servicesMarginInr: 350.0,
    });
  });

  it('rejects negative gross amount', () => {
    expect(() => allocateRemoteHandsMargin(-1)).toThrow('grossAmount');
  });
});
