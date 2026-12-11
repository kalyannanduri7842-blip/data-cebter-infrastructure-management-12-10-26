export interface TorSwitchBufferStatus {
  dropPpm: number;
  unit: 'PPM';
  severity: 'NORMAL' | 'WARNING' | 'CRITICAL';
  actionRequired: boolean;
}

/**
 * Flags packet-buffer drops on east-west RDMA AI training fabrics.
 */
export function evaluateTorSwitchBuffer(value: number): TorSwitchBufferStatus {
  if (!Number.isFinite(value) || value < 0) {
    throw new Error('dropPpm must be a non-negative finite number');
  }
  if (value >= 500) {
    return { dropPpm: value, unit: 'PPM', severity: 'CRITICAL', actionRequired: true };
  }
  if (value >= 100) {
    return { dropPpm: value, unit: 'PPM', severity: 'WARNING', actionRequired: false };
  }
  return { dropPpm: value, unit: 'PPM', severity: 'NORMAL', actionRequired: false };
}
