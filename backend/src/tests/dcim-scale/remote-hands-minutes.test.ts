import { calculateRemoteHandsMinutes } from '../../modules/dcim-scale/remote-hands-minutes';

describe('calculateRemoteHandsMinutes', () => {
  it('waives allowance up to 30 and calculates billable overage', () => {
    expect(calculateRemoteHandsMinutes(30).netPayable).toBe(0);
    const billed = calculateRemoteHandsMinutes(40);
    expect(billed.billableUnits).toBe(10);
    expect(billed.netPayable).toBe(1003.0);
  });

  it('guards against negative inputs', () => {
    expect(() => calculateRemoteHandsMinutes(-5)).toThrow('minutes');
  });
});
