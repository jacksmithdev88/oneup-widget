export interface CommissionBand {
  label: string;
  min: number;
  max: number;
  rate: number;
}

export interface CommissionBreakdown {
  [key: string]: number;
}
