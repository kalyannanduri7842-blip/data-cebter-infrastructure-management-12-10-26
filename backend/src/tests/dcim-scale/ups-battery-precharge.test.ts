import { verifyUpsBatteryPrecharge } from '../../modules/dcim-scale/ups-battery-precharge';

describe('verifyUpsBatteryPrecharge', () => {
  it('blocks clearance when mandatory checks fail and permits explicit override', () => {
    const failed = verifyUpsBatteryPrecharge({ bmsPrechargeOk: false, cellTempNominal: true });
    expect(failed.cleared).toBe(false);
    expect(failed.blockers).toEqual(['BMS_PRECHARGE_FAIL']);

    expect(verifyUpsBatteryPrecharge({ bmsPrechargeOk: true, cellTempNominal: true })).toEqual({ cleared: true, blockers: [] });
    expect(verifyUpsBatteryPrecharge({ bmsPrechargeOk: false, cellTempNominal: false, overrideAuthorized: true }).cleared).toBe(true);
  });
});
