import React from "react";
import { cars as carsData } from "../data/carsData";

export const DashboardPage: React.FC = () => {
  const stats = [
    { label: "Active Rentals", value: "4", hint: "+2 today" },
    { label: "Fleet Utilisation", value: "72%", hint: "Last 7 days" },
    { label: "Monthly Revenue", value: "KSh 1,780,000", hint: "This month" },
  ];

  const cars = carsData.map(car => ({
    name: car.name,
    label: `${car.brand} · ${car.category}`,
    rate: car.pricePerDay
  }));

  const recent = [
    { user: "Alex Carter", car: "DBS 770 Ultimate", range: "12–14 Nov", total: "KSh 195,000", status: "upcoming" },
    { user: "Jordan Lee", car: "Model S Plaid", range: "8–11 Nov", total: "KSh 90,000", status: "completed" },
  ];

  return (
    <div className="space-y-8">
      <section className="rounded-[32px] border border-slate-800/80 bg-slate-950/95 p-6 shadow-[0_32px_80px_rgba(15,23,42,0.9)] md:p-8">
        <p className="text-[11px] uppercase tracking-[0.3em] text-slate-500">
          Business Overview
        </p>
        <h2 className="mt-2 text-2xl font-light tracking-[0.25em] text-slate-50">
          ZionRentals Dashboard
        </h2>

        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {stats.map((s) => (
            <div
              key={s.label}
              className="rounded-2xl border border-slate-700/70 bg-slate-900/80 px-4 py-3"
            >
              <p className="text-[10px] uppercase tracking-[0.2em] text-slate-500">
                {s.label}
              </p>
              <p className="mt-2 text-xl font-semibold text-slate-50">
                {s.value}
              </p>
              <p className="mt-1 text-[11px] text-slate-400">{s.hint}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-[1.2fr_1fr]">
        {/* Fleet performance */}
        <div className="rounded-[24px] border border-slate-800/80 bg-slate-950/95 p-5">
          <p className="text-[11px] uppercase tracking-[0.28em] text-slate-500">
            Fleet Insights
          </p>
          <p className="mt-2 text-sm text-slate-300">
            Top performing vehicles by utilisation and revenue.
          </p>
          <div className="mt-4 space-y-3">
            {cars.map((c) => (
              <div
                key={c.name}
                className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-900/80 px-3 py-2"
              >
                <div>
                  <p className="text-xs text-slate-100">{c.name}</p>
                  <p className="text-[11px] text-slate-500">{c.label}</p>
                </div>
                <p className="text-sm text-cyan-300">KSh {c.rate.toLocaleString()} / day</p>
              </div>
            ))}
          </div>
        </div>

        {/* Recent rentals */}
        <div className="rounded-[24px] border border-slate-800/80 bg-slate-950/95 p-5">
          <p className="text-[11px] uppercase tracking-[0.28em] text-slate-500">
            Recent Bookings
          </p>
          <p className="mt-2 text-sm text-slate-300">
            Monitor upcoming and completed trips.
          </p>
          <div className="mt-4 space-y-3">
            {recent.map((r) => (
              <div
                key={r.user + r.range}
                className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-900/80 px-3 py-2"
              >
                <div>
                  <p className="text-xs text-slate-100">
                    {r.user} · {r.car}
                  </p>
                  <p className="text-[11px] text-slate-500">{r.range}</p>
                </div>
                <div className="text-right">
                  <span
                    className={`mb-1 inline-flex rounded-full px-2 py-0.5 text-[10px] capitalize ${
                      r.status === "upcoming"
                        ? "bg-cyan-400/10 text-cyan-300"
                        : "bg-slate-500/10 text-slate-300"
                    }`}
                  >
                    {r.status}
                  </span>
                  <p className="text-xs text-slate-100">{r.total}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};