import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { auth } from "../auth/auth";

export const LoginPage: React.FC = () => {
  const nav = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = () => {
    if (auth.login(email, password)) {
      nav("/dashboard");
    } else {
      setError("Incorrect email or password");
    }
  };

  return (
    <div className="mx-auto max-w-sm space-y-6 pt-20">
      <h2 className="text-center text-2xl text-slate-100 tracking-[0.25em]">
        Login
      </h2>

      <div className="rounded-3xl border border-slate-800/80 bg-slate-950/95 p-6 space-y-4">
        {error && (
          <p className="text-xs text-red-400 text-center">{error}</p>
        )}

        <input
          className="w-full rounded-full border border-slate-700 bg-slate-900 px-4 py-2 text-xs"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <div className="relative">
          <input
            type={show ? "text" : "password"}
            className="w-full rounded-full border border-slate-700 bg-slate-900 px-4 py-2 text-xs"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <span
            className="absolute right-4 top-2 cursor-pointer text-xs text-slate-400"
            onClick={() => setShow(!show)}
          >
            {show ? "Hide" : "Show"}
          </span>
        </div>

        <button
          onClick={handleLogin}
          className="btn-neon w-full rounded-full bg-gradient-to-r from-cyan-400 to-emerald-400 py-2 text-xs text-slate-900"
        >
          Login
        </button>

        <div className="text-center text-xs text-slate-500">
          <Link to="/reset" className="text-cyan-300">
            Forgot password?
          </Link>
        </div>

        <div className="text-center text-xs text-slate-500">
          New user?{" "}
          <Link className="text-cyan-300" to="/register">
            Create account
          </Link>
        </div>
      </div>
    </div>
  );
};