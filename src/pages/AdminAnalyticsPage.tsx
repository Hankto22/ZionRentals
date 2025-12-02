import React from "react";
import { serviceState } from "../state/service";
import { fleet } from "../state/fleet";

interface Rental {
  total: number;
}

export const AdminAnalyticsPage: React.FC = () => {
  // Placeholder for rentals data - replace with real source when available
  const allRentals: Rental[] = []; // e.g., from backend or state
  const services = serviceState.get();
  const cars = fleet.get();

  const totalRevenue = allRentals.reduce((sum, r) => sum + r.total, 0);
  const totalServiceCost = services.reduce((sum, s) => sum + s.cost, 0);

  return (
    <div className="space-y-6">
      <h2 className="text-xl tracking-[0.25em] text-slate-100">
        Analytics
      </h2>

      <div className="grid gap-4 md:grid-cols-4">
        <Card label="Total Revenue" value={`KSh ${totalRevenue.toLocaleString()}`} />
        <Card label="Service Spend" value={`KSh ${totalServiceCost.toLocaleString()}`} />
        <Card label="Fleet Size" value={cars.length.toString()} />
        <Card label="Total Rentals" value={allRentals.length.toString()} />
      </div>

      <div className="rounded-3xl border border-slate-800 bg-slate-950 p-6 text-xs text-slate-300">
        <p className="mb-2 text-[11px] uppercase tracking-[0.2em] text-slate-500">
          Simple Trend (demo)
        </p>
        <p>
          You can plug Recharts or any chart library here to show revenue per month,
          breakdown by car, utilization %, etc.
        </p>
      </div>
    </div>
  );
};

const Card: React.FC<{ label: string; value: string }> = ({ label, value }) => (
  <div className="rounded-2xl border border-slate-800 bg-slate-950 px-4 py-3 text-xs">
    <p className="text-[10px] uppercase tracking-[0.2em] text-slate-500">
      {label}
    </p>
    <p className="mt-2 text-sm text-slate-100">{value}</p>
  </div>
);