import React, { useState } from "react";
import { Link } from "react-router-dom";

export const ResetPasswordPage: React.FC = () => {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  return (
    <div className="mx-auto max-w-sm space-y-6 pt-20">
      <h2 className="text-center text-2xl tracking-[0.25em] text-slate-100">
        Reset Password
      </h2>

      <div className="rounded-3xl border border-slate-800/80 bg-slate-950/95 p-6 space-y-4">
        {sent ? (
          <p className="text-center text-xs text-cyan-300">
            Check your email for reset instructions (demo).
          </p>
        ) : (
          <>
            <input
              className="w-full rounded-full border border-slate-700 bg-slate-900 px-4 py-2 text-xs"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <button
              onClick={() => setSent(true)}
              className="btn-neon w-full rounded-full bg-gradient-to-r from-cyan-400 to-emerald-400 py-2 text-xs text-slate-900"
            >
              Send Reset Link
            </button>
          </>
        )}

        <div className="text-center text-xs text-slate-500">
          <Link to="/login" className="text-cyan-300">
            Back to login
          </Link>
        </div>
      </div>
    </div>
  );
};