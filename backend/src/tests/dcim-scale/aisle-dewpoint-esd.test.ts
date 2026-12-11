import { evaluateAisleDewpointEsd } from '../../modules/dcim-scale/aisle-dewpoint-esd';

describe('evaluateAisleDewpointEsd', () => {
  it('classifies NORMAL, WARNING (<= 32), and CRITICAL (<= 22) %', () => {
    expect(evaluateAisleDewpointEsd(44.8).severity).toBe('NORMAL');
    expect(evaluateAisleDewpointEsd(27.0).severity).toBe('WARNING');
    const crit = evaluateAisleDewpointEsd(15.4);
    expect(crit.severity).toBe('CRITICAL');
    expect(crit.actionRequired).toBe(true);
  });

  it('rejects negative or non-finite readings', () => {
    expect(() => evaluateAisleDewpointEsd(-1)).toThrow('rhPct');
  });
});
