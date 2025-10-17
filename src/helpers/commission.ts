import type { CommissionBand, CommissionBreakdown } from "../types/commission";

export function calculateCommission(
  value: number,
  bands: CommissionBand[]
): { total: number; breakdown: CommissionBreakdown } {
  const breakdown: CommissionBreakdown = {};
  let total = 0;

  bands.forEach((band) => {
    const bandRevenue = Math.min(
      Math.max(value - band.min, 0),
      band.max - band.min
    );
    const bandCommission = bandRevenue * band.rate;
    total += bandCommission;
    breakdown[band.label] = bandCommission;
  });

  return { total, breakdown };
}
