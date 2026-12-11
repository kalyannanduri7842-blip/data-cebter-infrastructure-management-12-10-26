export interface CrossConnectDeliveryKpi {
  deliveredOnTime: number;
  orderedPatches: number;
  ratePct: number;
  meetsTarget: boolean;
}

/**
 * Tracks meet-me-room fiber patches tested & handed over in 48h.
 */
export function computeCrossConnectDelivery(deliveredOnTime: number, orderedPatches: number): CrossConnectDeliveryKpi {
  if (deliveredOnTime < 0 || orderedPatches <= 0) {
    throw new Error('deliveredOnTime must be non-negative and orderedPatches strictly positive');
  }
  const ratePct = Number(((deliveredOnTime / orderedPatches) * 100).toFixed(2));
  return {
    deliveredOnTime,
    orderedPatches,
    ratePct,
    meetsTarget: ratePct >= 94,
  };
}
