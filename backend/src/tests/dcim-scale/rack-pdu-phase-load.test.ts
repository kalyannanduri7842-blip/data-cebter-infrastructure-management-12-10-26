import { evaluateRackPduPhaseLoad } from '../../modules/dcim-scale/rack-pdu-phase-load';

describe('evaluateRackPduPhaseLoad', () => {
  it('classifies NORMAL, WARNING (>= 72), and CRITICAL (>= 82) %', () => {
    expect(evaluateRackPduPhaseLoad(43.2).severity).toBe('NORMAL');
    expect(evaluateRackPduPhaseLoad(77.0).severity).toBe('WARNING');
    const crit = evaluateRackPduPhaseLoad(98.4);
    expect(crit.severity).toBe('CRITICAL');
    expect(crit.actionRequired).toBe(true);
  });

  it('rejects negative or non-finite readings', () => {
    expect(() => evaluateRackPduPhaseLoad(-1)).toThrow('branchLoadPct');
  });
});
