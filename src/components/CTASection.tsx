export default function CTASection() {
  return (
    <section className="bg-bg py-10 md:py-14">
      <div className="container">
        <div className="relative overflow-hidden rounded-[1.75rem] border border-slate-800 bg-gradient-to-r from-surface to-surface-muted px-6 py-8 sm:px-10 sm:py-10">
          <div className="max-w-xl space-y-3">
            <p className="text-[11px] uppercase tracking-[0.28em] text-slate-500">
              Ready to drive
            </p>
            <h2 className="text-xl font-semibold text-heading sm:text-2xl">
              Reserve your neon-lit escape.
            </h2>
            <p className="text-sm text-text-muted">
              Choose a car, lock in your dates, and we’ll have it detailed,
              fueled, and waiting. No hidden fees, no last-minute surprises.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <button className="rounded-full bg-accent px-6 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-accent-foreground hover:brightness-110 transition">
                Start booking
              </button>
              <button className="rounded-full border border-slate-600 px-6 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-slate-200 hover:border-accent hover:text-accent transition">
                Explore fleet
              </button>
            </div>
          </div>

          <div className="pointer-events-none absolute -right-16 -bottom-16 h-40 w-40 rounded-full border border-accent/60 opacity-60" />
        </div>
      </div>
    </section>
  );
}