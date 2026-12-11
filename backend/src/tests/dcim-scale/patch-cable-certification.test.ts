import { computePatchCableCertification } from '../../modules/dcim-scale/patch-cable-certification';

describe('computePatchCableCertification', () => {
  it('computes ratio KPI against 97% SLA benchmark', () => {
    expect(computePatchCableCertification(100.0, 100).meetsTarget).toBe(true);
    expect(computePatchCableCertification(89, 100).meetsTarget).toBe(false);
  });

  it('rejects zero or negative denominator', () => {
    expect(() => computePatchCableCertification(10, 0)).toThrow('testedFibers');
  });
});
