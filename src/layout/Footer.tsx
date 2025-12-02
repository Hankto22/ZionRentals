import React from "react";
import { Link } from "react-router-dom";

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-slate-800/80 bg-slate-950/95 text-slate-400 dark:bg-slate-950/95">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-6 text-xs md:flex-row md:items-center md:justify-between md:px-8">
        <div className="space-y-1">
          <p className="text-[10px] uppercase tracking-[0.25em] text-slate-500">
            ZionRentals
          </p>
          <p className="text-xs text-slate-300">
            Premium car rentals across Nairobi. Drive luxury, live freedom.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-[11px] uppercase tracking-[0.2em]">
          <Link to="/cars" className="hover:text-cyan-300">
            Browse Cars
          </Link>
          <Link to="/my-rentals" className="hover:text-cyan-300">
            My Rentals
          </Link>
          <Link to="/about" className="hover:text-cyan-300">
            About
          </Link>
          <Link to="/contact" className="hover:text-cyan-300">
            Contact
          </Link>
          <Link to="/terms" className="hover:text-cyan-300">
            Terms
          </Link>
        </div>

        <div className="flex items-center gap-3 text-[11px]">
          <span>© {new Date().getFullYear()} ZionRentals</span>
          <span className="h-3 w-px bg-slate-700" />
          <a
            href="https://wa.me/"
            target="_blank"
            rel="noreferrer"
            className="hover:text-cyan-300"
          >
            WhatsApp
          </a>
          <a
            href="#"
            className="hover:text-cyan-300"
          >
            Instagram
          </a>
          <a
            href="#"
            className="hover:text-cyan-300"
          >
            X
          </a>
        </div>
      </div>
    </footer>
  );
};