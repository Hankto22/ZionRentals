export default function Navbar() {
  return (
    <header className="border-b border-slate-800/80 bg-bg/80 backdrop-blur">
      <nav className="container flex h-16 items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent text-xs font-bold text-accent-foreground shadow-[var(--shadow-glow)]">
            ZR
          </div>
          <div className="leading-tight">
            <div className="text-sm font-semibold tracking-[0.18em] text-slate-200 uppercase">
              ZionRental
            </div>
            <div className="text-[11px] text-slate-500">
              Performance Car Hire
            </div>
          </div>
        </div>

        <div className="hidden items-center gap-7 text-xs font-medium text-slate-300 md:flex">
          <a href="#fleet" className="hover:text-accent transition">
            Fleet
          </a>
          <a href="#specs" className="hover:text-accent transition">
            Tech Spec
          </a>
          <a href="#why" className="hover:text-accent transition">
            Why us
          </a>
        </div>

        <div className="flex items-center gap-3">
          <button className="hidden rounded-full border border-slate-700 px-4 py-1.5 text-xs text-slate-200 hover:border-accent hover:text-accent transition md:inline-flex">
            Log In
          </button>
          <button className="rounded-full bg-accent px-4 py-1.5 text-xs font-semibold text-accent-foreground hover:brightness-110 transition shadow-[var(--shadow-glow)]">
            Book Now
          </button>
        </div>
      </nav>
    </header>
  );
}