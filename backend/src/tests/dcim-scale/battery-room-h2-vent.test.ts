import { verifyBatteryRoomH2Vent } from '../../modules/dcim-scale/battery-room-h2-vent';

describe('verifyBatteryRoomH2Vent', () => {
  it('blocks clearance when mandatory checks fail and permits explicit override', () => {
    const failed = verifyBatteryRoomH2Vent({ h2ExhaustRunning: false, acidSpillKitReady: true });
    expect(failed.cleared).toBe(false);
    expect(failed.blockers).toEqual(['H2_VENT_OFF']);

    expect(verifyBatteryRoomH2Vent({ h2ExhaustRunning: true, acidSpillKitReady: true })).toEqual({ cleared: true, blockers: [] });
    expect(verifyBatteryRoomH2Vent({ h2ExhaustRunning: false, acidSpillKitReady: false, overrideAuthorized: true }).cleared).toBe(true);
  });
});
