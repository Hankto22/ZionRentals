import React, { useState } from "react";

export const MpesaPayment: React.FC<{ amount: number }> = ({ amount }) => {
  const [phone, setPhone] = useState("");
  const [sent, setSent] = useState(false);

  return (
    <div className="space-y-4">
      <p className="text-xs text-slate-400">Enter Mpesa number</p>

      <input
        className="w-full rounded-full border border-slate-700 bg-slate-900 px-4 py-2 text-xs"
        placeholder="07..."
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
      />

      {!sent ? (
        <button
          onClick={() => setSent(true)}
          className="btn-neon w-full rounded-full bg-gradient-to-r from-cyan-400 to-emerald-400 py-2 text-xs text-slate-900"
        >
          Send STK Push
        </button>
      ) : (
        <p className="text-xs text-cyan-300 text-center">
          STK Push sent! Complete payment on your phone.
        </p>
      )}

      <p className="text-xs text-slate-400 text-center">
        Amount: <span className="text-slate-100">KSh {amount.toLocaleString()}</span>
      </p>
    </div>
  );
};