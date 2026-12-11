export interface RemoteHandsMinutesBill {
  minutes: number;
  billableUnits: number;
  grossCharge: number;
  netPayable: number;
}

/**
 * Bills technician ticket minutes beyond 30 monthly included minutes.
 */
export function calculateRemoteHandsMinutes(units: number, customRate = 85): RemoteHandsMinutesBill {
  if (!Number.isFinite(units) || units < 0 || customRate < 0) {
    throw new Error('minutes and rate must be non-negative');
  }
  const billableUnits = Number(Math.max(0, units - 30).toFixed(2));
  const grossCharge = Number((billableUnits * customRate * (1 + 18 / 100)).toFixed(2));
  const cappedTotal = grossCharge;
  return {
    minutes: units,
    billableUnits,
    grossCharge,
    netPayable: Number(cappedTotal.toFixed(2)),
  };
}
