import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { auth } from "../auth/auth";

export const RegisterPage: React.FC = () => {
  const nav = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [pass1, setPass1] = useState("");
  const [pass2, setPass2] = useState("");
  const [error, setError] = useState("");

  const handleRegister = () => {
    if (pass1 !== pass2) return setError("Passwords do not match!");

    auth.register({ name, email, password: pass1 });
    nav("/login");
  };

  return (
    <div className="mx-auto max-w-sm space-y-6 pt-20">
      <h2 className="text-center text-2xl tracking-[0.25em] text-slate-100">
        Create Account
      </h2>

      <div className="rounded-3xl border border-slate-800/80 bg-slate-950/95 p-6 space-y-4">
        {error && <p className="text-xs text-red-400 text-center">{error}</p>}

        <input
          className="w-full rounded-full border border-slate-700 bg-slate-900 px-4 py-2 text-xs"
          placeholder="Full name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          className="w-full rounded-full border border-slate-700 bg-slate-900 px-4 py-2 text-xs"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          className="w-full rounded-full border border-slate-700 bg-slate-900 px-4 py-2 text-xs"
          placeholder="Password"
          type="password"
          value={pass1}
          onChange={(e) => setPass1(e.target.value)}
        />

        <input
          className="w-full rounded-full border border-slate-700 bg-slate-900 px-4 py-2 text-xs"
          placeholder="Confirm Password"
          type="password"
          value={pass2}
          onChange={(e) => setPass2(e.target.value)}
        />

        <button
          onClick={handleRegister}
          className="btn-neon w-full rounded-full bg-gradient-to-r from-cyan-400 to-emerald-400 py-2 text-xs text-slate-900"
        >
          Register
        </button>

        <div className="text-center text-xs text-slate-500">
          Already have an account?{" "}
          <Link className="text-cyan-300" to="/login">
            Login
          </Link>
        </div>
      </div>
    </div>
  );
};