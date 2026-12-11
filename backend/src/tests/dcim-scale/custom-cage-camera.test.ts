import { calculateCustomCageCamera } from '../../modules/dcim-scale/custom-cage-camera';

describe('calculateCustomCageCamera', () => {
  it('waives allowance up to 2 and calculates billable overage', () => {
    expect(calculateCustomCageCamera(2).netPayable).toBe(0);
    const billed = calculateCustomCageCamera(12);
    expect(billed.billableUnits).toBe(10);
    expect(billed.netPayable).toBe(17700.0);
  });

  it('guards against negative inputs', () => {
    expect(() => calculateCustomCageCamera(-5)).toThrow('cameras');
  });
});
