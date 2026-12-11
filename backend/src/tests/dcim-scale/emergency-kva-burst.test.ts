import { calculateEmergencyKvaBurst } from '../../modules/dcim-scale/emergency-kva-burst';

describe('calculateEmergencyKvaBurst', () => {
  it('waives allowance up to 0 and calculates billable overage', () => {
    expect(calculateEmergencyKvaBurst(0).netPayable).toBe(0);
    const billed = calculateEmergencyKvaBurst(10);
    expect(billed.billableUnits).toBe(10);
    expect(billed.netPayable).toBe(28320.0);
  });

  it('guards against negative inputs', () => {
    expect(() => calculateEmergencyKvaBurst(-5)).toThrow('extraKw');
  });
});
