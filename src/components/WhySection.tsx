function StatBox({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-slate-800 bg-surface/70 p-4">
      <p className="text-[11px] uppercase tracking-[0.22em] text-slate-500">
        {label}
      </p>
      <p className="mt-2 text-lg font-semibold text-accent">{value}</p>
    </div>
  );
}

export default function WhySection() {
  return (
    <section
      id="why"
      className="border-b border-slate-900 bg-bg py-10 md:py-14"
    >
      <div className="container grid gap-8 md:grid-cols-[1.1fr,0.9fr]">
        <div>
          <p className="text-[11px] uppercase tracking-[0.28em] text-slate-500">
            Why ZionRental
          </p>
          <h2 className="mt-1 text-xl font-semibold text-heading sm:text-2xl">
            Precision, performance, and presence.
          </h2>
          <p className="mt-3 max-w-lg text-sm text-text-muted">
            Every vehicle in our lineup is chosen for its balance of raw power,
            refined handling, and night-ready aesthetics. From the moment you
            unlock the door, the cabin feels like a cockpit.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-3 md:grid-cols-3 text-xs">
          <StatBox label="Avg. delivery time" value="25 min" />
          <StatBox label="Client rating" value="4.9 / 5" />
          <StatBox label="Locations" value="12 cities" />
        </div>
      </div>
    </section>
  );
}