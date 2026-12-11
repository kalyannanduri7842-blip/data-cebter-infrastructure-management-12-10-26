export interface DlcLeakManifoldLockInput {
  pressureHoldPassed: boolean;
  dripSensorArmed: boolean;
  overrideAuthorized?: boolean;
}

/**
 * Prevents server GPU power-on before pressure hold & drip tray pass.
 */
export function verifyDlcLeakManifoldLock(input: DlcLeakManifoldLockInput): { cleared: boolean; blockers: string[] } {
  const blockers: string[] = [];
  if (!input.pressureHoldPassed) blockers.push('MANIFOLD_LEAK_FAIL');
  if (!input.dripSensorArmed) blockers.push('DRIP_SENSOR_OFFLINE');
  if (blockers.length === 0) return { cleared: true, blockers: [] };
  return { cleared: Boolean(input.overrideAuthorized), blockers };
}
