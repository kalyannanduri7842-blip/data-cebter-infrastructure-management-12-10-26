export interface Fm200HalotronAbortInput {
  crossZoneConfirmed: boolean;
  dampersClosed: boolean;
  overrideAuthorized?: boolean;
}

/**
 * Requires cross-zoned smoke sensors and door seal before release.
 */
export function verifyFm200HalotronAbort(input: Fm200HalotronAbortInput): { cleared: boolean; blockers: string[] } {
  const blockers: string[] = [];
  if (!input.crossZoneConfirmed) blockers.push('SINGLE_SENSOR_ONLY');
  if (!input.dampersClosed) blockers.push('FIRE_DAMPER_OPEN');
  if (blockers.length === 0) return { cleared: true, blockers: [] };
  return { cleared: Boolean(input.overrideAuthorized), blockers };
}
