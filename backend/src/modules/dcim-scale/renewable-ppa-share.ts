export interface RenewablePpaShareKpi {
  renewableKwh: number;
  totalFacilityKwh: number;
  ratePct: number;
  meetsTarget: boolean;
}

/**
 * Tracks zero-carbon renewable kWh share vs total facility draw.
 */
export function computeRenewablePpaShare(renewableKwh: number, totalFacilityKwh: number): RenewablePpaShareKpi {
  if (renewableKwh < 0 || totalFacilityKwh <= 0) {
    throw new Error('renewableKwh must be non-negative and totalFacilityKwh strictly positive');
  }
  const ratePct = Number(((renewableKwh / totalFacilityKwh) * 100).toFixed(2));
  return {
    renewableKwh,
    totalFacilityKwh,
    ratePct,
    meetsTarget: ratePct >= 60,
  };
}
