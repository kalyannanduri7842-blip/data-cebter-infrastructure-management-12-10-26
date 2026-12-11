import { allocateAiGpuPodCosting } from '../../modules/dcim-scale/ai-gpu-pod-costing';

describe('allocateAiGpuPodCosting', () => {
  it('allocates 64%/24% and residual cleanly with penny-exact sum', () => {
    expect(allocateAiGpuPodCosting(1000)).toEqual({
      utilityPowerInr: 640.0,
      liquidCoolingOpsInr: 240.0,
      podSupportInr: 120.0,
    });
  });

  it('rejects negative gross amount', () => {
    expect(() => allocateAiGpuPodCosting(-1)).toThrow('grossAmount');
  });
});
