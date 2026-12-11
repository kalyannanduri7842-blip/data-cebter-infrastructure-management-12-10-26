export interface CmdbAssetAccuracyKpi {
  matchedAssets: number;
  totalAssets: number;
  ratePct: number;
  meetsTarget: boolean;
}

/**
 * Measures verified server serial/U-position matches during audit.
 */
export function computeCmdbAssetAccuracy(matchedAssets: number, totalAssets: number): CmdbAssetAccuracyKpi {
  if (matchedAssets < 0 || totalAssets <= 0) {
    throw new Error('matchedAssets must be non-negative and totalAssets strictly positive');
  }
  const ratePct = Number(((matchedAssets / totalAssets) * 100).toFixed(2));
  return {
    matchedAssets,
    totalAssets,
    ratePct,
    meetsTarget: ratePct >= 99,
  };
}
