export interface PhysicalSocOpexSplit {
  guardForceInr: number;
  biometricSystemsInr: number;
  cctvRetentionInr: number;
}

/**
 * Allocates physical security spend across perimeter guards, access, and video.
 */
export function allocatePhysicalSocOpex(grossAmount: number): PhysicalSocOpexSplit {
  if (!Number.isFinite(grossAmount) || grossAmount < 0) {
    throw new Error('grossAmount must be non-negative');
  }
  const guardForceInr = Number((grossAmount * (58 / 100)).toFixed(2));
  const biometricSystemsInr = Number((grossAmount * (22 / 100)).toFixed(2));
  const cctvRetentionInr = Number(Math.max(0, grossAmount - guardForceInr - biometricSystemsInr).toFixed(2));
  return { guardForceInr, biometricSystemsInr, cctvRetentionInr };
}
