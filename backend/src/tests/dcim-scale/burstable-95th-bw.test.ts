import { calculateBurstable95thBw } from '../../modules/dcim-scale/burstable-95th-bw';

describe('calculateBurstable95thBw', () => {
  it('waives allowance up to 1000 and calculates billable overage', () => {
    expect(calculateBurstable95thBw(1000).netPayable).toBe(0);
    const billed = calculateBurstable95thBw(1010);
    expect(billed.billableUnits).toBe(10);
    expect(billed.netPayable).toBe(212.4);
  });

  it('guards against negative inputs', () => {
    expect(() => calculateBurstable95thBw(-5)).toThrow('mbps95th');
  });
});
