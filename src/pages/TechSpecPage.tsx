import React from "react";
import { useParams, Link } from "react-router-dom";
import { cars } from "../data/carsData";

export const TechSpecPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();

  const car = cars.find((c) => c.id === id);

  if (!car) {
    return (
      <div className="py-10 text-center text-slate-400">
        Car not found. <Link to="/cars" className="text-cyan-300">Back to cars</Link>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <section className="space-y-2">
        <p className="text-[11px] uppercase tracking-[0.3em] text-slate-500">
          Specification
        </p>
        <h2 className="text-2xl font-light tracking-[0.25em] text-slate-50">
          {car.brand} · {car.name}
        </h2>
      </section>

      <section className="rounded-3xl border border-slate-800/80 bg-slate-950/95 px-8 py-6">
        <div className="grid gap-6 md:grid-cols-2">
          {Object.entries(car.techSpec).map(([key, val]) => (
            <div
              key={key}
              className="rounded-2xl border border-slate-800/80 bg-slate-900/70 p-4 hover-lift"
            >
              <p className="text-[10px] uppercase tracking-[0.25em] text-slate-500">
                {key}
              </p>
              <p className="mt-1 text-sm text-slate-100">{val}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-2xl border border-slate-800/80 bg-slate-950/95 p-5 text-center">
        <Link
          to={`/booking/${car.id}`}
          className="btn-neon inline-flex rounded-full bg-gradient-to-r from-cyan-400 to-emerald-400 px-8 py-3 text-[11px] font-medium text-slate-950"
        >
          Book this car
        </Link>
      </section>
    </div>
  );
};