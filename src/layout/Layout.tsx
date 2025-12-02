import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { Sidebar } from "./Sidebar";
import { Header } from "./Header";
import { TopNav } from "./TopNav";
import { Footer } from "./Footer";
import { ChatWidget } from "../components/ChatWidget";

type LayoutProps = {
  children: React.ReactNode;
};

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isDark, setIsDark] = useState(true); // for theme toggle (section 5)
  const location = useLocation();

  // apply dark / light theme to <html>
  useEffect(() => {
    const root = document.documentElement;
    if (isDark) root.classList.add("dark");
    else root.classList.remove("dark");
  }, [isDark]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-[#020617] dark:text-slate-100">
      {/* Sidebar (desktop + mobile) */}
      <Sidebar
        collapsed={collapsed}
        setCollapsed={setCollapsed}
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
      />

      {/* Main content */}
      <div
        className={`flex min-h-screen flex-col transition-[margin-left] duration-200
        lg:ml-[5rem] ${collapsed ? "lg:ml-[5rem]" : "lg:ml-[16rem]"}`}
      >
        {/* Mobile Header */}
        <Header onOpenMobile={() => setMobileOpen(true)} />

        {/* Desktop Top Navigation */}
        <TopNav isDark={isDark} setIsDark={setIsDark} />

        <main
          key={location.pathname}
          className="page-transition mx-auto w-full max-w-6xl px-4 pb-10 pt-6 lg:px-8"
        >
          {children}
        </main>
        <Footer />
      </div>
      <ChatWidget />
    </div>
  );
};