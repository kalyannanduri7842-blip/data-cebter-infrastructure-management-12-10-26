import { allocateWholesaleHyperscale } from '../../modules/dcim-scale/wholesale-hyperscale';

describe('allocateWholesaleHyperscale', () => {
  it('allocates 42%/46% and residual cleanly with penny-exact sum', () => {
    expect(allocateWholesaleHyperscale(1000)).toEqual({
      coreShellRentInr: 420.0,
      mepAmortizationInr: 460.0,
      propertyMgmtInr: 120.0,
    });
  });

  it('rejects negative gross amount', () => {
    expect(() => allocateWholesaleHyperscale(-1)).toThrow('grossAmount');
  });
});
