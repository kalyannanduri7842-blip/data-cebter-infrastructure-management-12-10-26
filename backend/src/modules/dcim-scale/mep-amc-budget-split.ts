export interface MepAmcBudgetSplitSplit {
  upsBatteryAmcInr: number;
  chillerCoolingAmcInr: number;
  dgSwitchgearAmcInr: number;
}

/**
 * Splits critical facility OEM AMC contracts across UPS, HVAC, and DG sets.
 */
export function allocateMepAmcBudgetSplit(grossAmount: number): MepAmcBudgetSplitSplit {
  if (!Number.isFinite(grossAmount) || grossAmount < 0) {
    throw new Error('grossAmount must be non-negative');
  }
  const upsBatteryAmcInr = Number((grossAmount * (38 / 100)).toFixed(2));
  const chillerCoolingAmcInr = Number((grossAmount * (40 / 100)).toFixed(2));
  const dgSwitchgearAmcInr = Number(Math.max(0, grossAmount - upsBatteryAmcInr - chillerCoolingAmcInr).toFixed(2));
  return { upsBatteryAmcInr, chillerCoolingAmcInr, dgSwitchgearAmcInr };
}
