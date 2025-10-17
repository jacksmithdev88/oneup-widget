import type { CommissionBand } from "../types/commission";

export const COMMISSION_BANDS: CommissionBand[] = [
  { label: "£0 → £5k", min: 0, max: 5000, rate: 0 },
  { label: "£5k → £10k", min: 5000, max: 10000, rate: 0.1 },
  { label: "£10k → £15k", min: 10000, max: 15000, rate: 0.15 },
  { label: "£15k → £20k", min: 15000, max: 20000, rate: 0.2 },
  { label: "£20k+", min: 20000, max: Infinity, rate: 0.25 },
];
