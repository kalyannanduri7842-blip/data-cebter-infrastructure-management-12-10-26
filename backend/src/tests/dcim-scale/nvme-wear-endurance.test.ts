import { evaluateNvmeWearEndurance } from '../../modules/dcim-scale/nvme-wear-endurance';

describe('evaluateNvmeWearEndurance', () => {
  it('classifies NORMAL, WARNING (<= 18), and CRITICAL (<= 8) %', () => {
    expect(evaluateNvmeWearEndurance(25.2).severity).toBe('NORMAL');
    expect(evaluateNvmeWearEndurance(13.0).severity).toBe('WARNING');
    const crit = evaluateNvmeWearEndurance(5.6);
    expect(crit.severity).toBe('CRITICAL');
    expect(crit.actionRequired).toBe(true);
  });

  it('rejects negative or non-finite readings', () => {
    expect(() => evaluateNvmeWearEndurance(-1)).toThrow('wearLeftPct');
  });
});
