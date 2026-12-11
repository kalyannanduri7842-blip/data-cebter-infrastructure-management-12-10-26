import { verifyRackDualFeedGate } from '../../modules/dcim-scale/rack-dual-feed-gate';

describe('verifyRackDualFeedGate', () => {
  it('blocks clearance when mandatory checks fail and permits explicit override', () => {
    const failed = verifyRackDualFeedGate({ feedAOnline: false, feedBOnline: true });
    expect(failed.cleared).toBe(false);
    expect(failed.blockers).toEqual(['FEED_A_DOWN']);

    expect(verifyRackDualFeedGate({ feedAOnline: true, feedBOnline: true })).toEqual({ cleared: true, blockers: [] });
    expect(verifyRackDualFeedGate({ feedAOnline: false, feedBOnline: false, overrideAuthorized: true }).cleared).toBe(true);
  });
});
