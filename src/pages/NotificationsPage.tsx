import React from "react";
import { notify } from "../state/notifications";

export const NotificationsPage: React.FC = () => {
  const list = notify.get();

  return (
    <div className="space-y-4">
      <h2 className="text-xl tracking-[0.25em] text-slate-50">Notifications</h2>

      <div className="space-y-3">
        {list.map((n) => (
          <div
            key={n.id}
            onClick={() => notify.markRead(n.id)}
            className={`rounded-xl border px-4 py-3 ${
              n.read
                ? "border-slate-700 bg-slate-900"
                : "border-cyan-400/20 bg-slate-900/80"
            }`}
          >
            <p className="text-sm text-slate-100">{n.title}</p>
            <p className="text-xs text-slate-400">{n.message}</p>
          </div>
        ))}
      </div>
    </div>
  );
};