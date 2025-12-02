import React from "react";

export const InvoicePage: React.FC = () => {
  const printPDF = () => {
    window.print();
  };

  return (
    <div className="max-w-lg mx-auto p-10 bg-slate-950 text-slate-100 rounded-3xl border border-slate-800 space-y-6">
      <h2 className="text-xl tracking-[0.25em] text-center">Invoice</h2>

      <div className="space-y-1 text-xs">
        <p>ZionRentals</p>
        <p>Nairobi, Kenya</p>
        <p>Date: {new Date().toLocaleDateString()}</p>
      </div>

      <div className="border border-slate-700 rounded-xl p-4 text-xs space-y-2">
        <p className="text-slate-400">Service:</p>
        <p>Car Rental (Tesla Model S Plaid)</p>

        <p className="text-slate-400 mt-3">Total:</p>
        <p className="text-lg font-semibold">KSh 45,000</p>
      </div>

      <button
        onClick={printPDF}
        className="btn-neon w-full rounded-full bg-gradient-to-r from-cyan-400 to-emerald-400 py-2 text-xs text-slate-900"
      >
        Download PDF
      </button>
    </div>
  );
};