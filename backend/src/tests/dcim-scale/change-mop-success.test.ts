import { computeChangeMopSuccess } from '../../modules/dcim-scale/change-mop-success';

describe('computeChangeMopSuccess', () => {
  it('computes ratio KPI against 99% SLA benchmark', () => {
    expect(computeChangeMopSuccess(100.0, 100).meetsTarget).toBe(true);
    expect(computeChangeMopSuccess(91, 100).meetsTarget).toBe(false);
  });

  it('rejects zero or negative denominator', () => {
    expect(() => computeChangeMopSuccess(10, 0)).toThrow('executedMops');
  });
});
