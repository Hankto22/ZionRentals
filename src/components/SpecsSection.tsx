const dimensions = [
  { label: "Length", value: "4,760 mm" },
  { label: "Width", value: "2,024 mm (incl. mirrors)" },
  { label: "Height", value: "1,285 mm" },
  { label: "Wheelbase", value: "2,805 mm" },
  { label: "Fuel Tank Capacity", value: "78 L" },
];

const performance = [
  { label: "Maximum Power", value: "770 PS at 6,400 rpm" },
  { label: "Maximum Torque", value: "900 Nm @ 1,800–5,000 rpm" },
  { label: "0–62 mph", value: "3.4 s" },
  { label: "Maximum Speed", value: "211 mph" },
];

export default function SpecsSection() {
  return (
    <section
      id="specs"
      className="border-b border-slate-900 bg-surface-muted"
    >
      <div className="container grid gap-10 py-10 md:grid-cols-[1.1fr,0.9fr] md:py-14">
        {/* Left: spec table style like your screenshot */}
        <div className="rounded-[1.5rem] border border-slate-800 bg-bg p-6 shadow-lg shadow-black/50">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold tracking-[0.2em] text-slate-100 uppercase">
              Specification
            </h3>
            <span className="text-[11px] text-slate-500">
              Example spec for our Vantage class
            </span>
          </div>

          <div className="mt-6 grid gap-8 md:grid-cols-2">
            <div>
              <p className="text-[11px] uppercase tracking-[0.22em] text-slate-500">
                Dimensions
              </p>
              <dl className="mt-3 space-y-2 text-xs text-slate-200">
                {dimensions.map((item) => (
                  <div
                    key={item.label}
                    className="flex justify-between gap-3 border-b border-slate-800/60 pb-1"
                  >
                    <dt className="text-slate-500">{item.label}</dt>
                    <dd className="text-right text-slate-100">{item.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-[0.22em] text-slate-500">
                Performance
              </p>
              <dl className="mt-3 space-y-2 text-xs text-slate-200">
                {performance.map((item) => (
                  <div
                    key={item.label}
                    className="flex justify-between gap-3 border-b border-slate-800/60 pb-1"
                  >
                    <dt className="text-slate-500">{item.label}</dt>
                    <dd className="text-right text-slate-100">{item.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          <div className="mt-6 flex items-center justify-between text-[11px] text-slate-500">
            <span>Figures shown are for reference vehicles.</span>
            <span className="text-accent">Full spec sheet →</span>
          </div>
        </div>

        {/* Right: vertical hero image + tech text */}
        <div className="flex flex-col gap-4">
          <div className="relative overflow-hidden rounded-[1.5rem] border border-slate-800 bg-gradient-to-b from-surface to-surface-muted shadow-[var(--shadow-glow)]">
            <div className="aspect-[3/4] bg-slate-950">
              <img
                src="https://images.pexels.com/photos/210019/pexels-photo-210019.jpeg?auto=compress&cs=tinysrgb&w=1200"
                alt="Top view car"
                className="h-full w-full object-cover object-center"
              />
            </div>
          </div>

          <div className="rounded-[1.25rem] border border-slate-800 bg-bg/90 p-5 text-sm text-text-muted">
            <h3 className="text-sm font-semibold text-heading">
              Ferocity in fine art.
            </h3>
            <p className="mt-2 text-xs text-text-muted">
              The design language of our flagship models is echoed through our
              entire rental fleet: sharpened front ends, flowing lines, and
              lighting tuned for night drives. Every booking feels like a
              one-night ownership experience.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}