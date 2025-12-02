import React, { useEffect, useState, useRef } from "react";
import { NavLink } from "react-router-dom";
import { useI18n } from "../i18n/useI18n";
import { notify } from "../state/notifications";

type TopNavProps = {
  isDark: boolean;
  setIsDark: (v: boolean) => void;
};

export const TopNav: React.FC<TopNavProps> = ({ isDark, setIsDark }) => {
  const [shrunk, setShrunk] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastScrollY = useRef(0);
  const { lang, setLang } = useI18n();

  useEffect(() => {
    const handler = () => {
      const current = window.scrollY;
      setShrunk(current > 20);

      // hide when scrolling down, show when scrolling up
      if (current > lastScrollY.current + 8) {
        setHidden(true);
      } else if (current < lastScrollY.current - 8) {
        setHidden(false);
      }
      lastScrollY.current = current;
    };
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);
  const navItems = [
    { label: "Overview", to: "/" },
    { label: "Tech Spec", to: "/tech-spec" },
    { label: "Dashboard", to: "/dashboard" },
    { label: "Booking", to: "/booking" },
  ];

  return (
    <div
      className={`
        hidden lg:flex
        items-center justify-between
        border-b border-slate-800/80
        glass
        transition-all duration-300
        ${shrunk ? "h-12 px-6" : "h-16 px-10"}
        ${hidden ? "-translate-y-full opacity-0" : "translate-y-0 opacity-100"}
      `}
    >
      <div className="flex items-center gap-10">
        {/* Gradient Orb Logo */}
        <div className="flex items-center gap-3">
          <div className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br
              from-cyan-400 via-emerald-400 to-slate-900
              text-[11px] font-bold text-slate-900 shadow-[0_20px_50px_rgba(34,211,238,0.5)]
            ">
            CR
          </div>
          <div className="leading-tight">
            <p className="text-[10px] uppercase tracking-[0.25em] text-slate-500">
              ZionRentals · Premium Fleet
            </p>
            <p className="text-xs tracking-[0.3em] text-slate-100">Your Journey Starts Here</p>
          </div>
        </div>

        {/* Center Navigation Links */}
        <nav className="flex items-center gap-8">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `
                text-[11px] uppercase tracking-[0.25em]
                ${
                  isActive
                    ? "text-cyan-300 after:block after:h-[2px] after:bg-cyan-300 after:rounded-full after:mt-1"
                    : "text-slate-400 hover:text-cyan-300 hover-lift"
                }
              `
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </div>

      {/* Right Icons */}
      <div className="flex items-center gap-4">
        {/* Search (Desktop Only) */}
        <div className="hidden items-center rounded-full border border-slate-700/70
              bg-slate-900/70 px-3 py-1 text-xs text-slate-300 md:flex
        ">
          <span className="mr-2 text-slate-500">⌕</span>
          <input
            className="bg-transparent text-xs outline-none placeholder:text-slate-500"
            placeholder="Search car, spec, rental…"
          />
        </div>

        {/* Notifications */}
        <NavLink
          to="/notifications"
          className="relative flex h-9 w-9 items-center justify-center rounded-full
              border border-slate-700/70 text-slate-200 hover:bg-slate-800"
        >
          🔔
          {notify.unreadCount() > 0 && (
            <span className="absolute -right-1 -top-1 h-2 w-2 rounded-full bg-red-500" />
          )}
        </NavLink>

        {/* Language toggle */}
        <button
          onClick={() => setLang(lang === "en" ? "sw" : "en")}
          className="rounded-full border border-slate-700/70 px-3 py-1 text-[10px] text-slate-200 hover:bg-slate-800"
        >
          {lang === "en" ? "SW" : "EN"}
        </button>

        {/* Theme toggle */}
        <button
          type="button"
          onClick={() => setIsDark(!isDark)}
          className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-700/70 text-slate-200 hover:bg-slate-800"
          title={isDark ? "Enable Dark Mode" : "Enable Light Mode"}
        >
          {isDark ? "☀️" : "🌙"}
        </button>

        {/* User Avatar */}
        <div className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br
            from-cyan-300 to-emerald-300 text-slate-900 font-semibold">
          AC
        </div>
      </div>
    </div>
  );
};