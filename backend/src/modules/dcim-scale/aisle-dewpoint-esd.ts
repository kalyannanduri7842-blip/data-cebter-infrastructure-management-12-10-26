export interface AisleDewpointEsdStatus {
  rhPct: number;
  unit: '%';
  severity: 'NORMAL' | 'WARNING' | 'CRITICAL';
  actionRequired: boolean;
}

/**
 * Alerts DC ops when dry supply air drops below ASHRAE 5.5C dewpoint.
 */
export function evaluateAisleDewpointEsd(value: number): AisleDewpointEsdStatus {
  if (!Number.isFinite(value) || value < 0) {
    throw new Error('rhPct must be a non-negative finite number');
  }
  if (value <= 22) {
    return { rhPct: value, unit: '%', severity: 'CRITICAL', actionRequired: true };
  }
  if (value <= 32) {
    return { rhPct: value, unit: '%', severity: 'WARNING', actionRequired: false };
  }
  return { rhPct: value, unit: '%', severity: 'NORMAL', actionRequired: false };
}
