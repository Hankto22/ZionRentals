import React from "react";

export const RentalsPage: React.FC = () => (
  <div className="space-y-8">
    <section className="rounded-[32px] border border-slate-800/70 bg-slate-950/95 p-6 shadow-neon md:p-8">
      <div className="text-[11px] uppercase tracking-[0.3em] text-slate-400">
        History
      </div>
      <h2 className="mt-3 text-2xl font-light tracking-[0.25em] text-slate-50">
        My Rentals
      </h2>
      <p className="mt-4 text-slate-300">List of user's rentals will be displayed here.</p>
    </section>
  </div>
);