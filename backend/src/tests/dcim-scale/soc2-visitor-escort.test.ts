import { verifySoc2VisitorEscort } from '../../modules/dcim-scale/soc2-visitor-escort';

describe('verifySoc2VisitorEscort', () => {
  it('blocks clearance when mandatory checks fail and permits explicit override', () => {
    const failed = verifySoc2VisitorEscort({ ndaSigned: false, escortAssigned: true });
    expect(failed.cleared).toBe(false);
    expect(failed.blockers).toEqual(['NDA_MISSING']);

    expect(verifySoc2VisitorEscort({ ndaSigned: true, escortAssigned: true })).toEqual({ cleared: true, blockers: [] });
    expect(verifySoc2VisitorEscort({ ndaSigned: false, escortAssigned: false, overrideAuthorized: true }).cleared).toBe(true);
  });
});
