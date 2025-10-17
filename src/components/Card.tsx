import type { ChangeEvent } from "react";
import { useState } from "react";
import type { CommissionBreakdown } from "../types/commission";
import { calculateCommission } from "../helpers/commission";
import { COMMISSION_BANDS } from "../const/commission";

export function Card() {
  const [revenue, setRevenue] = useState<string>("");
  const [totalCommission, setTotalCommission] = useState<number>(0);
  const [commissionBreakdown, setCommissionBreakdown] =
    useState<CommissionBreakdown>({});

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setRevenue(value);

    const numericValue = value === "" ? 0 : parseFloat(value);
    const { total, breakdown } = calculateCommission(
      numericValue,
      COMMISSION_BANDS
    );
    setTotalCommission(total);
    setCommissionBreakdown(breakdown);
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-md w-full max-w-md">
      <h3 className="text-lg font-semibold mb-4">Commission Calculator</h3>

      <div className="mb-4">
        <label className="block text-sm font-medium mb-1">
          Enter Total Revenue
        </label>
        <input
          type="number"
          className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="£0"
          value={revenue}
          onChange={handleChange}
        />
      </div>

      <div className="mb-6">
        <p className="text-xl font-bold">
          Total Commission: £{totalCommission.toLocaleString()}
        </p>
      </div>

      <div>
        <h4 className="font-semibold mb-2">Commission Breakdown</h4>
        <div className="space-y-2">
          {Object.entries(commissionBreakdown).map(([band, amount]) => (
            <div key={band} className="flex justify-between">
              <span>{band}</span>
              <span>£{amount.toLocaleString()}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
