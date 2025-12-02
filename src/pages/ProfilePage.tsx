import React, { useState } from "react";
import { auth } from "../auth/auth";

export const ProfilePage: React.FC = () => {
  const user = auth.getUser();
  const [name, setName] = useState(user?.name || "");
  const [pass, setPass] = useState(user?.password || "");

  const save = () => {
    auth.register({ name, email: user!.email, password: pass });
    alert("Profile updated!");
  };

  return (
    <div className="max-w-md space-y-6">
      <h2 className="text-xl tracking-[0.25em] text-slate-100">
        My Profile
      </h2>

      <div className="rounded-3xl border border-slate-800 bg-slate-950 p-6 space-y-4">
        <div className="flex justify-center">
          <div className="h-20 w-20 rounded-full bg-slate-800 flex items-center justify-center text-3xl">
            {name[0]?.toUpperCase()}
          </div>
        </div>

        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full rounded-full border bg-slate-900 px-4 py-2 text-xs"
        />

        <input
          value={pass}
          type="password"
          onChange={(e) => setPass(e.target.value)}
          className="w-full rounded-full border bg-slate-900 px-4 py-2 text-xs"
        />

        <button
          onClick={save}
          className="btn-neon w-full rounded-full bg-gradient-to-r from-cyan-400 to-emerald-400 py-2 text-xs text-slate-900"
        >
          Save Changes
        </button>

        <button
          onClick={() => {
            auth.logout();
            window.location.href = "/login";
          }}
          className="w-full rounded-full border border-red-600 py-2 text-xs text-red-400"
        >
          Logout
        </button>
      </div>
    </div>
  );
};