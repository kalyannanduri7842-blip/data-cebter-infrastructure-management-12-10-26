import { calculateDdosScrubbingBurst } from '../../modules/dcim-scale/ddos-scrubbing-burst';

describe('calculateDdosScrubbingBurst', () => {
  it('waives allowance up to 10 and calculates billable overage', () => {
    expect(calculateDdosScrubbingBurst(10).netPayable).toBe(0);
    const billed = calculateDdosScrubbingBurst(20);
    expect(billed.billableUnits).toBe(10);
    expect(billed.netPayable).toBe(5310.0);
  });

  it('guards against negative inputs', () => {
    expect(() => calculateDdosScrubbingBurst(-5)).toThrow('attackGbps');
  });
});
