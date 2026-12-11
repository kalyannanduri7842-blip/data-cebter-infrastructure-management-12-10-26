export interface BatteryRoomH2VentInput {
  h2ExhaustRunning: boolean;
  acidSpillKitReady: boolean;
  overrideAuthorized?: boolean;
}

/**
 * Locks battery maintenance until H2 exhaust fan proves airflow.
 */
export function verifyBatteryRoomH2Vent(input: BatteryRoomH2VentInput): { cleared: boolean; blockers: string[] } {
  const blockers: string[] = [];
  if (!input.h2ExhaustRunning) blockers.push('H2_VENT_OFF');
  if (!input.acidSpillKitReady) blockers.push('SPILL_KIT_MISSING');
  if (blockers.length === 0) return { cleared: true, blockers: [] };
  return { cleared: Boolean(input.overrideAuthorized), blockers };
}
