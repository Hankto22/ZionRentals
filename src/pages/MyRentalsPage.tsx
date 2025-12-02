import React from "react";

type RentalStatus = "upcoming" | "active" | "completed";

type Rental = {
  id: string;
  carName: string;
  brand: string;
  from: string;
  to: string;
  total: number;
  status: RentalStatus;
};

const rentals: Rental[] = [
  {
    id: "RNT-001",
    carName: "DBS 770 Ultimate",
    brand: "Aston Martin",
    from: "2025-12-02",
    to: "2025-12-04",
    total: 195000,
    status: "upcoming",
  },
  {
    id: "RNT-002",
    carName: "Model S Plaid",
    brand: "Tesla",
    from: "2025-11-20",
    to: "2025-11-22",
    total: 90000,
    status: "completed",
  },
];

export const MyRentalsPage: React.FC = () => {
  return (
    <div className="space-y-6">
      <section className="space-y-2">
        <p className="text-[11px] uppercase tracking-[0.3em] text-slate-500">
          My rentals
        </p>
        <h2 className="text-2xl font-light tracking-[0.25em] text-slate-50">
          Manage your bookings
        </h2>
        <p className="text-xs text-slate-400">
          View upcoming, active, and past trips with ZionRentals.
        </p>
      </section>

      <section className="rounded-[24px] border border-slate-800/80 bg-slate-950/95 p-4 md:p-5">
        <div className="hidden grid-cols-[1.5fr_1fr_1fr_1fr_auto] gap-4 border-b border-slate-800 pb-2 text-[11px] uppercase tracking-[0.2em] text-slate-500 md:grid">
          <span>Car</span>
          <span>From</span>
          <span>To</span>
          <span>Total</span>
          <span>Status</span>
        </div>

        <div className="divide-y divide-slate-800">
          {rentals.map((rental) => (
            <div
              key={rental.id}
              className="flex flex-col gap-3 py-3 text-xs md:grid md:grid-cols-[1.5fr_1fr_1fr_1fr_auto] md:items-center"
            >
              <div>
                <p className="text-slate-100">
                  {rental.brand} · {rental.carName}
                </p>
                <p className="text-[11px] text-slate-500">{rental.id}</p>
              </div>
              <div className="text-slate-300">
                {rental.from} <span className="md:hidden">→</span>
              </div>
              <div className="text-slate-300">{rental.to}</div>
              <div className="text-slate-100">
                KSh {rental.total.toLocaleString()}
              </div>
              <div className="flex items-center justify-between gap-2 md:justify-end">
                <span
                  className={`inline-flex rounded-full px-3 py-1 text-[10px] uppercase tracking-[0.2em] ${
                    rental.status === "upcoming"
                      ? "bg-cyan-400/10 text-cyan-300"
                      : rental.status === "active"
                      ? "bg-emerald-400/10 text-emerald-300"
                      : "bg-slate-500/10 text-slate-300"
                  }`}
                >
                  {rental.status}
                </span>
                {rental.status === "upcoming" && (
                  <button className="rounded-full border border-slate-600 px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-slate-300 hover:bg-slate-800">
                    Manage
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};