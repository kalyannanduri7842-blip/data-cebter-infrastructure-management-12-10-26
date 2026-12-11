export interface RaisedFloorLeakStatus {
  leakMeters: number;
  unit: 'm';
  severity: 'NORMAL' | 'WARNING' | 'CRITICAL';
  actionRequired: boolean;
}

/**
 * Triggers immediate solenoid close on CRAC condensate/chiller leaks.
 */
export function evaluateRaisedFloorLeak(value: number): RaisedFloorLeakStatus {
  if (!Number.isFinite(value) || value < 0) {
    throw new Error('leakMeters must be a non-negative finite number');
  }
  if (value >= 3) {
    return { leakMeters: value, unit: 'm', severity: 'CRITICAL', actionRequired: true };
  }
  if (value >= 1) {
    return { leakMeters: value, unit: 'm', severity: 'WARNING', actionRequired: false };
  }
  return { leakMeters: value, unit: 'm', severity: 'NORMAL', actionRequired: false };
}
