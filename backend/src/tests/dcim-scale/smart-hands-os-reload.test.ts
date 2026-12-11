import { calculateSmartHandsOsReload } from '../../modules/dcim-scale/smart-hands-os-reload';

describe('calculateSmartHandsOsReload', () => {
  it('waives allowance up to 0 and calculates billable overage', () => {
    expect(calculateSmartHandsOsReload(0).netPayable).toBe(0);
    const billed = calculateSmartHandsOsReload(10);
    expect(billed.billableUnits).toBe(10);
    expect(billed.netPayable).toBe(29500.0);
  });

  it('guards against negative inputs', () => {
    expect(() => calculateSmartHandsOsReload(-5)).toThrow('servers');
  });
});
