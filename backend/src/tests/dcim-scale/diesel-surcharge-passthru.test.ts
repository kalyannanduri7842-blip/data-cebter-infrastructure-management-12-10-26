import { calculateDieselSurchargePassthru } from '../../modules/dcim-scale/diesel-surcharge-passthru';

describe('calculateDieselSurchargePassthru', () => {
  it('waives allowance up to 2 and calculates billable overage', () => {
    expect(calculateDieselSurchargePassthru(2).netPayable).toBe(0);
    const billed = calculateDieselSurchargePassthru(12);
    expect(billed.billableUnits).toBe(10);
    expect(billed.netPayable).toBe(68250.0);
  });

  it('guards against negative inputs', () => {
    expect(() => calculateDieselSurchargePassthru(-5)).toThrow('genRunHours');
  });
});
