import React from "react";
import { useLocation } from "react-router-dom";

type HeaderProps = {
  onOpenMobile: () => void;
};

export const Header: React.FC<HeaderProps> = ({ onOpenMobile }) => {
  const location = useLocation();
  const titleMap: Record<string, string> = {
    "/": "Drive Luxury. Live Freedom.",
    "/dashboard": "ZionRentals Dashboard",
    "/cars/aston-dbs": "Car Details",
    "/tech-spec": "Vehicle Specifications",
    "/booking": "Complete Your Reservation",
  };
  const title = titleMap[location.pathname] ?? "ZionRentals";

  return (
    <header
      className="
        sticky top-0 z-30
        glass border-b border-slate-800/80
        backdrop-blur-xl
        transition-all duration-300
      "
    >
      <div className="flex items-center justify-between px-4 py-3 lg:px-8">
        <div className="flex items-center gap-3">
          <button
            className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-700/70 text-slate-200 hover:bg-slate-800 lg:hidden"
            onClick={onOpenMobile}
          >
            ☰
          </button>
          <div>
            <div className="text-[10px] uppercase tracking-[0.32em] text-slate-400">
              ZionRentals
            </div>
            <h1 className="text-xs font-light uppercase tracking-[0.35em] text-slate-50 md:text-sm">
              {title}
            </h1>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden items-center rounded-full border border-slate-700/80 bg-slate-900/70 px-3 py-1 text-xs text-slate-300 md:flex">
            <span className="mr-2 text-slate-500">⌕</span>
            <input
              className="bg-transparent text-xs outline-none placeholder:text-slate-500"
              placeholder="Search car, spec, or rental…"
            />
          </div>
          <button className="relative flex h-9 w-9 items-center justify-center rounded-full border border-slate-700/70 text-slate-200 hover:bg-slate-800">
            🔔
            <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-accent-green" />
          </button>
        </div>
      </div>
    </header>
  );
};