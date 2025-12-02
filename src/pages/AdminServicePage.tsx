import React, { useState } from "react";
import { cars } from "../data/carsData";
import { serviceState } from "../state/service";

export const AdminServicePage: React.FC = () => {
  const [list, setList] = useState(serviceState.get());
  const [carId, setCarId] = useState(cars[0].id);
  const [title, setTitle] = useState("");
  const [cost, setCost] = useState("");

  const add = () => {
    serviceState.add({
      id: Math.random().toString(36).slice(2),
      carId,
      title,
      cost: Number(cost),
      date: new Date().toISOString(),
      status: "pending",
    });
    setList(serviceState.get());
  };

  const markDone = (id: string) => {
    serviceState.markDone(id);
    setList(serviceState.get());
  };

  return (
    <div className="space-y-6">
      <h2 className="text-xl tracking-[0.25em] text-slate-100">
        Maintenance Tracker
      </h2>

      <div className="rounded-3xl border bg-slate-950 p-6 space-y-4 max-w-md">
        <select
          value={carId}
          onChange={(e) => setCarId(e.target.value)}
          className="w-full rounded-full border bg-slate-900 px-4 py-2 text-xs"
        >
          {cars.map((c) => (
            <option key={c.id} value={c.id}>
              {c.brand} · {c.name}
            </option>
          ))}
        </select>

        <input
          placeholder="Service title"
          className="w-full rounded-full border bg-slate-900 px-4 py-2 text-xs"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          placeholder="Cost (KSh)"
          type="number"
          className="w-full rounded-full border bg-slate-900 px-4 py-2 text-xs"
          value={cost}
          onChange={(e) => setCost(e.target.value)}
        />

        <button
          onClick={add}
          className="btn-neon w-full rounded-full bg-gradient-to-r from-cyan-400 to-emerald-400 py-2 text-xs text-slate-900"
        >
          Add Service
        </button>
      </div>

      <div className="space-y-3">
        {list.map((s) => (
          <div
            key={s.id}
            className="rounded-xl border border-slate-800 bg-slate-950 p-4 text-xs"
          >
            <p className="text-slate-300">{s.title}</p>
            <p className="text-slate-500">
              {cars.find((c) => c.id === s.carId)?.name}
            </p>
            <p className="text-slate-400">KSh {s.cost.toLocaleString()}</p>

            <button
              disabled={s.status === "done"}
              onClick={() => markDone(s.id)}
              className={`mt-2 rounded-full px-3 py-1 ${
                s.status === "done"
                  ? "border border-green-500 text-green-500"
                  : "border border-yellow-500 text-yellow-500"
              }`}
            >
              {s.status === "done" ? "Completed" : "Mark Done"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};