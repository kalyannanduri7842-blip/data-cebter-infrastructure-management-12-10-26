import { computeAirflowContainmentEff } from '../../modules/dcim-scale/airflow-containment-eff';

describe('computeAirflowContainmentEff', () => {
  it('computes ratio KPI against 95% SLA benchmark', () => {
    expect(computeAirflowContainmentEff(99, 100).meetsTarget).toBe(true);
    expect(computeAirflowContainmentEff(87, 100).meetsTarget).toBe(false);
  });

  it('rejects zero or negative denominator', () => {
    expect(() => computeAirflowContainmentEff(10, 0)).toThrow('monitoredRacks');
  });
});
