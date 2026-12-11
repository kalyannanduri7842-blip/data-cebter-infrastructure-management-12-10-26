export interface IpV4BlockLeaseBill {
  extraIps: number;
  billableUnits: number;
  grossCharge: number;
  netPayable: number;
}

/**
 * Bills contiguous IPv4 address allocations past 1 included /29 block.
 */
export function calculateIpV4BlockLease(units: number, customRate = 220): IpV4BlockLeaseBill {
  if (!Number.isFinite(units) || units < 0 || customRate < 0) {
    throw new Error('extraIps and rate must be non-negative');
  }
  const billableUnits = Number(Math.max(0, units - 8).toFixed(2));
  const grossCharge = Number((billableUnits * customRate * (1 + 18 / 100)).toFixed(2));
  const cappedTotal = grossCharge;
  return {
    extraIps: units,
    billableUnits,
    grossCharge,
    netPayable: Number(cappedTotal.toFixed(2)),
  };
}
