import React, { useState } from "react";

export const CardPayment: React.FC<{ amount: number }> = ({ amount }) => {
  const [done, setDone] = useState(false);

  const submit = () => setDone(true);

  if (done) {
    return (
      <p className="text-xs text-emerald-400 text-center">
        Payment successful! 🎉
      </p>
    );
  }

  return (
    <div className="space-y-4">
      <p className="text-xs text-slate-400">Card payment</p>

      <input
        placeholder="Card number"
        className="w-full rounded-full border border-slate-700 bg-slate-900 px-4 py-2 text-xs"
      />

      <div className="flex gap-2">
        <input
          placeholder="MM/YY"
          className="flex-1 rounded-full border border-slate-700 bg-slate-900 px-4 py-2 text-xs"
        />
        <input
          placeholder="CVV"
          className="flex-1 rounded-full border border-slate-700 bg-slate-900 px-4 py-2 text-xs"
        />
      </div>

      <button
        onClick={submit}
        className="btn-neon w-full rounded-full bg-gradient-to-r from-cyan-400 to-emerald-400 py-2 text-xs text-slate-900"
      >
        Pay KSh {amount.toLocaleString()}
      </button>
    </div>
  );
};