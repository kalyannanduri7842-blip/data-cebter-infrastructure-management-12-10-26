export interface PatchCableCertificationKpi {
  passedFibers: number;
  testedFibers: number;
  ratePct: number;
  meetsTarget: boolean;
}

/**
 * Measures new trunk fibers passing insertion-loss test first time.
 */
export function computePatchCableCertification(passedFibers: number, testedFibers: number): PatchCableCertificationKpi {
  if (passedFibers < 0 || testedFibers <= 0) {
    throw new Error('passedFibers must be non-negative and testedFibers strictly positive');
  }
  const ratePct = Number(((passedFibers / testedFibers) * 100).toFixed(2));
  return {
    passedFibers,
    testedFibers,
    ratePct,
    meetsTarget: ratePct >= 97,
  };
}
