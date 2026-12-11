import { computeGeneratorStartRate } from '../../modules/dcim-scale/generator-start-rate';

describe('computeGeneratorStartRate', () => {
  it('computes ratio KPI against 99% SLA benchmark', () => {
    expect(computeGeneratorStartRate(100.0, 100).meetsTarget).toBe(true);
    expect(computeGeneratorStartRate(91, 100).meetsTarget).toBe(false);
  });

  it('rejects zero or negative denominator', () => {
    expect(() => computeGeneratorStartRate(10, 0)).toThrow('totalTestRuns');
  });
});
