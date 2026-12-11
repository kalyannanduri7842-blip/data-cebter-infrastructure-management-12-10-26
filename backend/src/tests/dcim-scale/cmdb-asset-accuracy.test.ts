import { computeCmdbAssetAccuracy } from '../../modules/dcim-scale/cmdb-asset-accuracy';

describe('computeCmdbAssetAccuracy', () => {
  it('computes ratio KPI against 99% SLA benchmark', () => {
    expect(computeCmdbAssetAccuracy(100.0, 100).meetsTarget).toBe(true);
    expect(computeCmdbAssetAccuracy(91, 100).meetsTarget).toBe(false);
  });

  it('rejects zero or negative denominator', () => {
    expect(() => computeCmdbAssetAccuracy(10, 0)).toThrow('totalAssets');
  });
});
