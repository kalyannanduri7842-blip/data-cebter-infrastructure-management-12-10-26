import { evaluateGeneratorDieselReserve } from '../../modules/dcim-scale/generator-diesel-reserve';

describe('evaluateGeneratorDieselReserve', () => {
  it('classifies NORMAL, WARNING (<= 48), and CRITICAL (<= 24) hrs', () => {
    expect(evaluateGeneratorDieselReserve(67.2).severity).toBe('NORMAL');
    expect(evaluateGeneratorDieselReserve(36.0).severity).toBe('WARNING');
    const crit = evaluateGeneratorDieselReserve(16.8);
    expect(crit.severity).toBe('CRITICAL');
    expect(crit.actionRequired).toBe(true);
  });

  it('rejects negative or non-finite readings', () => {
    expect(() => evaluateGeneratorDieselReserve(-1)).toThrow('fuelHoursLeft');
  });
});
