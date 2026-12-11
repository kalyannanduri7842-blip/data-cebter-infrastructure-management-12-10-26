export interface GeneratorAtsBypassInput {
  atsHealthy: boolean;
  upsRedundantN1: boolean;
  overrideAuthorized?: boolean;
}

/**
 * Blocks UPS static bypass transfer without healthy backup generator.
 */
export function verifyGeneratorAtsBypass(input: GeneratorAtsBypassInput): { cleared: boolean; blockers: string[] } {
  const blockers: string[] = [];
  if (!input.atsHealthy) blockers.push('ATS_FAULT');
  if (!input.upsRedundantN1) blockers.push('REDUNDANCY_LOST');
  if (blockers.length === 0) return { cleared: true, blockers: [] };
  return { cleared: Boolean(input.overrideAuthorized), blockers };
}
