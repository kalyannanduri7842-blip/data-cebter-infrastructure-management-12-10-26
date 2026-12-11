import { allocateTenantSlaCreditPool } from '../../modules/dcim-scale/tenant-sla-credit-pool';

describe('allocateTenantSlaCreditPool', () => {
  it('allocates 50%/30% and residual cleanly with penny-exact sum', () => {
    expect(allocateTenantSlaCreditPool(1000)).toEqual({
      powerBusReserveInr: 500.0,
      thermalSlaReserveInr: 300.0,
      networkSlaReserveInr: 200.0,
    });
  });

  it('rejects negative gross amount', () => {
    expect(() => allocateTenantSlaCreditPool(-1)).toThrow('grossAmount');
  });
});
