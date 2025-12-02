import React, { useState } from "react";
import { cars } from "../data/carsData";
import { notify } from "../state/notifications";

export const ChauffeurPage: React.FC = () => {
  const [car, setCar] = useState(cars[0].id);
  const [hours, setHours] = useState(4);
  const [location, setLocation] = useState("");
  const [time, setTime] = useState("");
  const [notes, setNotes] = useState("");

  const price = hours * 1500;

  const submit = () => {
    notify.push(
      "Chauffeur Booking",
      `Your chauffeur has been booked for ${hours} hours`
    );
    alert("Chauffeur booked!");
  };

  return (
    <div className="space-y-6 max-w-md">
      <h2 className="text-xl tracking-[0.25em] text-slate-100">
        Chauffeur Service
      </h2>

      <div className="rounded-3xl border bg-slate-950 p-6 space-y-4">
        <select
          className="w-full rounded-full border bg-slate-900 px-4 py-2 text-xs"
          value={car}
          onChange={(e) => setCar(e.target.value)}
        >
          {cars.map((c) => (
            <option key={c.id} value={c.id}>
              {c.brand} · {c.name}
            </option>
          ))}
        </select>

        <input
          type="number"
          min={1}
          className="w-full rounded-full border bg-slate-900 px-4 py-2 text-xs"
          value={hours}
          onChange={(e) => setHours(Number(e.target.value))}
          placeholder="Hours needed"
        />

        <input
          className="w-full rounded-full border bg-slate-900 px-4 py-2 text-xs"
          placeholder="Pickup location"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
        />

        <input
          type="time"
          className="w-full rounded-full border bg-slate-900 px-4 py-2 text-xs"
          value={time}
          onChange={(e) => setTime(e.target.value)}
        />

        <textarea
          className="w-full rounded-2xl border bg-slate-900 px-4 py-2 text-xs"
          placeholder="Notes for chauffeur"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
        />

        <p className="text-xs text-slate-400">
          Total: <span className="text-slate-100">KSh {price.toLocaleString()}</span>
        </p>

        <button
          onClick={submit}
          className="btn-neon w-full rounded-full bg-gradient-to-r from-cyan-400 to-emerald-400 py-2 text-xs text-slate-900"
        >
          Book Chauffeur
        </button>
      </div>
    </div>
  );
};