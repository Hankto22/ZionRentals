import React from "react";
import { NavLink } from "react-router-dom";

const mainNav = [
  { to: "/", label: "Home", icon: "🏠" },
  { to: "/dashboard", label: "Dashboard", icon: "📊" },
  { to: "/cars", label: "Browse Cars", icon: "🚗" },
  { to: "/my-rentals", label: "My Rentals", icon: "📅" },
];

const quickLinks = [
  { to: "/favorites", label: "Favorites", icon: "⭐" },
  { to: "/history", label: "History", icon: "🕒" },
  { to: "/profile", label: "Profile", icon: "👤" },
  { to: "/settings", label: "Settings", icon: "⚙️" },
];

type SidebarProps = {
  collapsed: boolean;
  setCollapsed: (v: boolean) => void;
  mobileOpen: boolean;
  setMobileOpen: (v: boolean) => void;
};

export const Sidebar: React.FC<SidebarProps> = ({
  collapsed,
  setCollapsed,
  mobileOpen,
  setMobileOpen,
}) => {
  const linkClass = (active: boolean) =>
    `
    flex items-center gap-3 px-3 py-2 rounded-full
    text-[10px] uppercase tracking-[0.25em]
    ${active
      ? "bg-gradient-to-r from-cyan-400 to-emerald-400 text-slate-950 shadow-[0_0_22px_rgba(34,211,238,0.6)]"
      : "text-slate-300 hover:bg-slate-800/70 hover-lift"
    }
  `;

  const renderNavSection = (
    label: string,
    items: { to: string; label: string; icon: string }[]
  ) => (
    <div className="space-y-2">
      {!collapsed && (
        <p className="px-3 text-[10px] uppercase tracking-[0.25em] text-slate-500">
          {label}
        </p>
      )}
      {items.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          onClick={() => setMobileOpen(false)}
          className={({ isActive }) => linkClass(isActive)}
        >
          <span className="text-base">{item.icon}</span>
          {!collapsed && <span>{item.label}</span>}
        </NavLink>
      ))}
    </div>
  );

  const content = (
    <div className="flex h-full flex-col px-3 py-4">
      {/* Logo */}
      <div className="mb-5 flex items-center gap-3 px-1">
        <div className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-cyan-400 via-emerald-400 to-slate-950 text-xs font-semibold text-slate-950 shadow-[0_18px_50px_rgba(34,211,238,0.4)]">
          ZR
        </div>
        {!collapsed && (
          <div className="leading-tight">
            <p className="text-[10px] uppercase tracking-[0.25em] text-slate-500">
              ZionRentals
            </p>
            <p className="text-xs font-medium text-slate-100">
              Premium Fleet
            </p>
          </div>
        )}
      </div>

      <div className="flex-1 space-y-5 overflow-y-auto pb-4">
        {renderNavSection("Main Menu", mainNav)}
        {renderNavSection("Quick Links", quickLinks)}
      </div>

      {/* User & collapse button */}
      <div className="mt-2 flex items-center justify-between gap-2 border-t border-slate-700/70 pt-3">
        <div className="flex items-center gap-2">
          <div className="grid h-8 w-8 place-items-center rounded-full bg-gradient-to-br from-cyan-400 to-emerald-400 text-[11px] font-semibold text-slate-900">
            AC
          </div>
          {!collapsed && (
            <div className="leading-tight">
              <p className="text-xs text-slate-100">Alex Carter</p>
              <p className="text-[10px] uppercase tracking-[0.2em] text-slate-500">
                Account Manager
              </p>
            </div>
          )}
        </div>
        <button
          type="button"
          onClick={() => setCollapsed(!collapsed)}
          className="hidden h-7 w-7 items-center justify-center rounded-full border border-slate-600/70 text-xs text-slate-300 hover:bg-slate-800 lg:flex"
        >
          {collapsed ? "›" : "‹"}
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop */}
      <aside
        className={`
          fixed inset-y-0 left-0 z-30 hidden
          glass border-r border-slate-800/80
          transition-[width] duration-300 ease-out
          shadow-[0_8px_40px_rgba(34,211,238,0.08)]
          ${collapsed ? "w-20" : "w-64"}
          lg:block
        `}
      >
        {content}
      </aside>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 bg-slate-950/80 backdrop-blur-sm lg:hidden">
          <aside className="absolute inset-y-0 left-0 w-64 border-r border-slate-800/80 bg-slate-950">
            {content}
          </aside>
          <button
            className="absolute inset-0"
            onClick={() => setMobileOpen(false)}
          />
        </div>
      )}
    </>
  );
};