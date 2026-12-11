import { verifySmartPduBranchLock } from '../../modules/dcim-scale/smart-pdu-branch-lock';

describe('verifySmartPduBranchLock', () => {
  it('blocks clearance when mandatory checks fail and permits explicit override', () => {
    const failed = verifySmartPduBranchLock({ breakerRatedOk: false, phasesBalanced: true });
    expect(failed.cleared).toBe(false);
    expect(failed.blockers).toEqual(['BREAKER_UNDERSIZED']);

    expect(verifySmartPduBranchLock({ breakerRatedOk: true, phasesBalanced: true })).toEqual({ cleared: true, blockers: [] });
    expect(verifySmartPduBranchLock({ breakerRatedOk: false, phasesBalanced: false, overrideAuthorized: true }).cleared).toBe(true);
  });
});
