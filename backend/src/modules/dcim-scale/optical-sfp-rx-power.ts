export interface OpticalSfpRxPowerStatus {
  lossDb: number;
  unit: 'dB';
  severity: 'NORMAL' | 'WARNING' | 'CRITICAL';
  actionRequired: boolean;
}

/**
 * Detects dirty fiber patches or bend losses dropping Rx dBm margin.
 */
export function evaluateOpticalSfpRxPower(value: number): OpticalSfpRxPowerStatus {
  if (!Number.isFinite(value) || value < 0) {
    throw new Error('lossDb must be a non-negative finite number');
  }
  if (value >= 16) {
    return { lossDb: value, unit: 'dB', severity: 'CRITICAL', actionRequired: true };
  }
  if (value >= 11) {
    return { lossDb: value, unit: 'dB', severity: 'WARNING', actionRequired: false };
  }
  return { lossDb: value, unit: 'dB', severity: 'NORMAL', actionRequired: false };
}
