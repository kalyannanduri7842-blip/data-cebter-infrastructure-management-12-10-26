export interface NistDriveShreddingBill {
  drivesShredded: number;
  billableUnits: number;
  grossCharge: number;
  netPayable: number;
}

/**
 * Bills serialized media shredding certificates past 0 free drives.
 */
export function calculateNistDriveShredding(units: number, customRate = 650): NistDriveShreddingBill {
  if (!Number.isFinite(units) || units < 0 || customRate < 0) {
    throw new Error('drivesShredded and rate must be non-negative');
  }
  const billableUnits = Number(Math.max(0, units - 0).toFixed(2));
  const grossCharge = Number((billableUnits * customRate * (1 + 18 / 100)).toFixed(2));
  const cappedTotal = grossCharge;
  return {
    drivesShredded: units,
    billableUnits,
    grossCharge,
    netPayable: Number(cappedTotal.toFixed(2)),
  };
}
