export interface ColocationMrrSplitSplit {
  powerAllocationInr: number;
  whitespaceLeaseInr: number;
  networkInterconnectInr: number;
}

/**
 * Splits customer monthly recurring revenue across power, white-space, and fiber.
 */
export function allocateColocationMrrSplit(grossAmount: number): ColocationMrrSplitSplit {
  if (!Number.isFinite(grossAmount) || grossAmount < 0) {
    throw new Error('grossAmount must be non-negative');
  }
  const powerAllocationInr = Number((grossAmount * (52 / 100)).toFixed(2));
  const whitespaceLeaseInr = Number((grossAmount * (34 / 100)).toFixed(2));
  const networkInterconnectInr = Number(Math.max(0, grossAmount - powerAllocationInr - whitespaceLeaseInr).toFixed(2));
  return { powerAllocationInr, whitespaceLeaseInr, networkInterconnectInr };
}
