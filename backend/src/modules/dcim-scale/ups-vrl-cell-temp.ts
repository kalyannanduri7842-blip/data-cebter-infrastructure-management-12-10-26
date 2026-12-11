export interface UpsVrlCellTempStatus {
  batteryRoomC: number;
  unit: 'C';
  severity: 'NORMAL' | 'WARNING' | 'CRITICAL';
  actionRequired: boolean;
}

/**
 * Protects battery bank lifecycle by flagging rooms warmer than 25C.
 */
export function evaluateUpsVrlCellTemp(value: number): UpsVrlCellTempStatus {
  if (!Number.isFinite(value) || value < 0) {
    throw new Error('batteryRoomC must be a non-negative finite number');
  }
  if (value >= 32) {
    return { batteryRoomC: value, unit: 'C', severity: 'CRITICAL', actionRequired: true };
  }
  if (value >= 27) {
    return { batteryRoomC: value, unit: 'C', severity: 'WARNING', actionRequired: false };
  }
  return { batteryRoomC: value, unit: 'C', severity: 'NORMAL', actionRequired: false };
}
