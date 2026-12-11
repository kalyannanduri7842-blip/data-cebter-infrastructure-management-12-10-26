import { allocateDdosProtectionSplit } from '../../modules/dcim-scale/ddos-protection-split';

describe('allocateDdosProtectionSplit', () => {
  it('allocates 55%/25% and residual cleanly with penny-exact sum', () => {
    expect(allocateDdosProtectionSplit(1000)).toEqual({
      upstreamScrubInr: 550.0,
      mitigationApplianceInr: 250.0,
      socMonitoringInr: 200.0,
    });
  });

  it('rejects negative gross amount', () => {
    expect(() => allocateDdosProtectionSplit(-1)).toThrow('grossAmount');
  });
});
