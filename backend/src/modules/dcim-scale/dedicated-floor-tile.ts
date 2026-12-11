export interface DedicatedFloorTileBill {
  tilesInstalled: number;
  billableUnits: number;
  grossCharge: number;
  netPayable: number;
}

/**
 * Bills facility engineer damper-tile installations past 1 free tile.
 */
export function calculateDedicatedFloorTile(units: number, customRate = 2200): DedicatedFloorTileBill {
  if (!Number.isFinite(units) || units < 0 || customRate < 0) {
    throw new Error('tilesInstalled and rate must be non-negative');
  }
  const billableUnits = Number(Math.max(0, units - 1).toFixed(2));
  const grossCharge = Number((billableUnits * customRate * (1 + 18 / 100)).toFixed(2));
  const cappedTotal = grossCharge;
  return {
    tilesInstalled: units,
    billableUnits,
    grossCharge,
    netPayable: Number(cappedTotal.toFixed(2)),
  };
}
