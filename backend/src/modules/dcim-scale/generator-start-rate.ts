export interface GeneratorStartRateKpi {
  passedStarts: number;
  totalTestRuns: number;
  ratePct: number;
  meetsTarget: boolean;
}

/**
 * Tracks automatic transfer switch & crank tests succeeding cleanly.
 */
export function computeGeneratorStartRate(passedStarts: number, totalTestRuns: number): GeneratorStartRateKpi {
  if (passedStarts < 0 || totalTestRuns <= 0) {
    throw new Error('passedStarts must be non-negative and totalTestRuns strictly positive');
  }
  const ratePct = Number(((passedStarts / totalTestRuns) * 100).toFixed(2));
  return {
    passedStarts,
    totalTestRuns,
    ratePct,
    meetsTarget: ratePct >= 99,
  };
}
