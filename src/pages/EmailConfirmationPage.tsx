import React from "react";

export const EmailConfirmationPage: React.FC = () => {
  return (
    <div className="max-w-lg mx-auto rounded-3xl border border-slate-800 bg-slate-950 p-10 mt-16 text-center space-y-4">
      <h2 className="text-2xl tracking-[0.25em] text-slate-100">
        Booking Confirmed!
      </h2>

      <p className="text-slate-400 text-sm">
        A confirmation email has been sent to your inbox.
      </p>

      <div className="rounded-xl border border-slate-700 bg-slate-900 p-4">
        <p className="text-sm text-slate-100 mb-1">Your booking is active.</p>
        <p className="text-xs text-slate-500">
          Thank you for choosing ZionRentals.
        </p>
      </div>

      <button
        className="btn-neon rounded-full bg-gradient-to-r from-cyan-400 to-emerald-400 px-6 py-2 text-xs text-slate-900"
        onClick={() => (window.location.href = "/my-rentals")}
      >
        View My Rentals
      </button>
    </div>
  );
};