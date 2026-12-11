import { evaluateUpsVrlCellTemp } from '../../modules/dcim-scale/ups-vrl-cell-temp';

describe('evaluateUpsVrlCellTemp', () => {
  it('classifies NORMAL, WARNING (>= 27), and CRITICAL (>= 32) C', () => {
    expect(evaluateUpsVrlCellTemp(16.2).severity).toBe('NORMAL');
    expect(evaluateUpsVrlCellTemp(29.5).severity).toBe('WARNING');
    const crit = evaluateUpsVrlCellTemp(38.4);
    expect(crit.severity).toBe('CRITICAL');
    expect(crit.actionRequired).toBe(true);
  });

  it('rejects negative or non-finite readings', () => {
    expect(() => evaluateUpsVrlCellTemp(-1)).toThrow('batteryRoomC');
  });
});
