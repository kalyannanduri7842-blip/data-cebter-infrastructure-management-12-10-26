import { verifyMopRollbackSignoff } from '../../modules/dcim-scale/mop-rollback-signoff';

describe('verifyMopRollbackSignoff', () => {
  it('blocks clearance when mandatory checks fail and permits explicit override', () => {
    const failed = verifyMopRollbackSignoff({ peerReviewedMop: false, rollbackTested: true });
    expect(failed.cleared).toBe(false);
    expect(failed.blockers).toEqual(['UNREVIEWED_MOP']);

    expect(verifyMopRollbackSignoff({ peerReviewedMop: true, rollbackTested: true })).toEqual({ cleared: true, blockers: [] });
    expect(verifyMopRollbackSignoff({ peerReviewedMop: false, rollbackTested: false, overrideAuthorized: true }).cleared).toBe(true);
  });
});
