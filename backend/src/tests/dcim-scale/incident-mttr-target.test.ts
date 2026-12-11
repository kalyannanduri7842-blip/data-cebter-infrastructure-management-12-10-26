import { computeIncidentMttrTarget } from '../../modules/dcim-scale/incident-mttr-target';

describe('computeIncidentMttrTarget', () => {
  it('computes ratio KPI against 92% SLA benchmark', () => {
    expect(computeIncidentMttrTarget(96, 100).meetsTarget).toBe(true);
    expect(computeIncidentMttrTarget(84, 100).meetsTarget).toBe(false);
  });

  it('rejects zero or negative denominator', () => {
    expect(() => computeIncidentMttrTarget(10, 0)).toThrow('totalSev1');
  });
});
