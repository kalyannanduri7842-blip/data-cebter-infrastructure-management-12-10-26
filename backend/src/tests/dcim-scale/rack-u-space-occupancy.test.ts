import { computeRackUSpaceOccupancy } from '../../modules/dcim-scale/rack-u-space-occupancy';

describe('computeRackUSpaceOccupancy', () => {
  it('computes ratio KPI against 72% SLA benchmark', () => {
    expect(computeRackUSpaceOccupancy(76, 100).meetsTarget).toBe(true);
    expect(computeRackUSpaceOccupancy(64, 100).meetsTarget).toBe(false);
  });

  it('rejects zero or negative denominator', () => {
    expect(() => computeRackUSpaceOccupancy(10, 0)).toThrow('totalRackUs');
  });
});
