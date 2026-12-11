export interface UpsBatteryPrechargeInput {
  bmsPrechargeOk: boolean;
  cellTempNominal: boolean;
  overrideAuthorized?: boolean;
}

/**
 * Blocks DC bus breaker closure when BMS precharge or temp fails.
 */
export function verifyUpsBatteryPrecharge(input: UpsBatteryPrechargeInput): { cleared: boolean; blockers: string[] } {
  const blockers: string[] = [];
  if (!input.bmsPrechargeOk) blockers.push('BMS_PRECHARGE_FAIL');
  if (!input.cellTempNominal) blockers.push('BATTERY_OVERTEMP');
  if (blockers.length === 0) return { cleared: true, blockers: [] };
  return { cleared: Boolean(input.overrideAuthorized), blockers };
}
