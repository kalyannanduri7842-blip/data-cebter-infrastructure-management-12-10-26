import { calculateDedicatedFloorTile } from '../../modules/dcim-scale/dedicated-floor-tile';

describe('calculateDedicatedFloorTile', () => {
  it('waives allowance up to 1 and calculates billable overage', () => {
    expect(calculateDedicatedFloorTile(1).netPayable).toBe(0);
    const billed = calculateDedicatedFloorTile(11);
    expect(billed.billableUnits).toBe(10);
    expect(billed.netPayable).toBe(25960.0);
  });

  it('guards against negative inputs', () => {
    expect(() => calculateDedicatedFloorTile(-5)).toThrow('tilesInstalled');
  });
});
