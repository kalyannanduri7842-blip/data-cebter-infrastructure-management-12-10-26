import { calculateBlankingPanelKit } from '../../modules/dcim-scale/blanking-panel-kit';

describe('calculateBlankingPanelKit', () => {
  it('waives allowance up to 4 and calculates billable overage', () => {
    expect(calculateBlankingPanelKit(4).netPayable).toBe(0);
    const billed = calculateBlankingPanelKit(14);
    expect(billed.billableUnits).toBe(10);
    expect(billed.netPayable).toBe(1770.0);
  });

  it('guards against negative inputs', () => {
    expect(() => calculateBlankingPanelKit(-5)).toThrow('uPanels');
  });
});
