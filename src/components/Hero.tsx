function SearchPanel() {
  return (
    <div className="mt-3 rounded-2xl border border-slate-800 bg-surface/80 p-3 shadow-[var(--shadow-glow)]">
      <form className="grid gap-3 text-[11px] sm:grid-cols-4 sm:text-xs">
        <div className="flex flex-col gap-1">
          <label className="uppercase tracking-[0.18em] text-slate-500">
            Pickup
          </label>
          <input
            type="text"
            placeholder="City or airport"
            className="h-9 rounded-lg border border-slate-800 bg-slate-950/70 px-3 text-xs text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-1 focus:ring-accent"
          />
        </div>
        <div className="flex flex-col gap-1">
          <label className="uppercase tracking-[0.18em] text-slate-500">
            From
          </label>
          <input
            type="date"
            className="h-9 rounded-lg border border-slate-800 bg-slate-950/70 px-3 text-xs text-slate-100 focus:outline-none focus:ring-1 focus:ring-accent"
          />
        </div>
        <div className="flex flex-col gap-1">
          <label className="uppercase tracking-[0.18em] text-slate-500">
            To
          </label>
          <input
            type="date"
            className="h-9 rounded-lg border border-slate-800 bg-slate-950/70 px-3 text-xs text-slate-100 focus:outline-none focus:ring-1 focus:ring-accent"
          />
        </div>
        <div className="flex items-end">
          <button
            type="submit"
            className="inline-flex h-9 w-full items-center justify-center rounded-lg bg-accent text-[11px] font-semibold uppercase tracking-[0.18em] text-accent-foreground hover:brightness-110 transition"
          >
            Search
          </button>
        </div>
      </form>
    </div>
  );
}

export default function Hero() {
  return (
    <section className="border-b border-slate-900 bg-bg">
      <div className="container grid gap-10 py-10 md:grid-cols-[1.1fr,0.9fr] md:py-16">
        {/* Left: text */}
        <div className="flex flex-col justify-center gap-6">
          <p className="text-[11px] uppercase tracking-[0.28em] text-accent-soft">
            Neon performance rentals
          </p>
          <h1 className="text-3xl font-semibold tracking-tight text-heading sm:text-4xl lg:text-5xl">
            Ferocity in{" "}
            <span className="bg-gradient-to-r from-accent-soft to-accent bg-clip-text text-transparent">
              fine art.
            </span>
          </h1>
          <p className="max-w-lg text-sm text-text-muted">
            Select from a curated collection of performance vehicles, each lit
            with the same precision as a gallery piece. Fully insured, fully
            detailed, ready when you are.
          </p>

          <SearchPanel />

          <div className="mt-1 flex flex-wrap items-center gap-6 text-[11px] text-slate-500">
            <span className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Instant confirmation
            </span>
            <span className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              Premium support 24/7
            </span>
          </div>
        </div>

        {/* Right: hero image block */}
        <div className="relative">
          <div className="pointer-events-none absolute -inset-10 rounded-[2.5rem] bg-accent/10 blur-3xl" />
          <div className="relative overflow-hidden rounded-[2rem] border border-slate-800 bg-gradient-to-b from-surface to-surface-muted shadow-[var(--shadow-glow)]">
            <div className="aspect-[4/3] bg-slate-950">
              <img
                src="https://images.pexels.com/photos/210019/pexels-photo-210019.jpeg?auto=compress&cs=tinysrgb&w=1600"
                alt="Performance car"
                className="h-full w-full object-cover object-center"
              />
            </div>
            <div className="flex items-center justify-between border-t border-slate-800/70 px-4 py-3 text-xs">
              <div>
                <p className="text-[11px] uppercase tracking-[0.2em] text-slate-500">
                  Featured
                </p>
                <p className="text-sm font-medium text-slate-100">
                  Aston Vantage Neon
                </p>
              </div>
              <div className="text-right">
                <p className="text-sm font-semibold text-accent">
                  $220{" "}
                  <span className="text-[11px] font-normal text-slate-400">
                    / day
                  </span>
                </p>
                <p className="text-[11px] text-slate-500">Fully insured</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}