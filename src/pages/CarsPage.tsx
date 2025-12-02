import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { cars } from "../data/carsData";
import { FavButton } from "../components/FavButton";
import { useCarSearch } from "../hooks/useCarSearch";

export const CarsPage: React.FC = () => {
  const { filters, update, results } = useCarSearch(cars);
  const [parallaxOffset, setParallaxOffset] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setParallaxOffset(window.scrollY * 0.15);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="space-y-6">
      {/* Header */}
      <section className="space-y-2">
        <p className="text-[11px] uppercase tracking-[0.3em] text-slate-500">
          Browse cars
        </p>
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h2 className="text-2xl font-light tracking-[0.25em] text-slate-50">
            Find the right car for your trip
          </h2>
          <p className="text-xs text-slate-400">
            {results.length} vehicles available in Nairobi
          </p>
        </div>
      </section>

      {/* Filters */}
      <section className="rounded-3xl border border-slate-800/80 bg-slate-950/95 p-4 md:p-5">
        <div className="grid gap-4 md:grid-cols-[1.5fr_1fr_1fr_1.2fr]">
          <label className="text-[11px] uppercase tracking-[0.2em] text-slate-500">
            Search
            <input
              value={filters.search}
              onChange={(e) => update({ search: e.target.value })}
              placeholder="Model, brand..."
              className="mt-1 w-full rounded-full border border-slate-700 bg-slate-900/80 px-3 py-1.5 text-xs text-slate-100 outline-none"
            />
          </label>
          <label className="text-[11px] uppercase tracking-[0.2em] text-slate-500">
            Category
            <select
              value={filters.categories[0] || "All"}
              onChange={(e) =>
                update({ categories: e.target.value === "All" ? [] : [e.target.value] })
              }
              className="mt-1 w-full rounded-full border border-slate-700 bg-slate-900/80 px-3 py-1.5 text-xs text-slate-100 outline-none"
            >
              <option>All</option>
              <option>Luxury</option>
              <option>Executive</option>
              <option>SUV</option>
              <option>7-seater</option>
              <option>Salon</option>
              <option>Electric</option>
              <option>Sports</option>
              <option>Van</option>
              <option>Pickup</option>
              <option>Economy</option>
            </select>
          </label>
          <label className="text-[11px] uppercase tracking-[0.2em] text-slate-500">
            Max price
            <div className="mt-1 flex items-center gap-2">
              <input
                type="range"
                min={30000}
                max={80000}
                step={5000}
                value={filters.maxPrice}
                onChange={(e) => update({ maxPrice: Number(e.target.value) })}
                className="w-full"
              />
              <span className="text-xs text-slate-300">
                KSh {filters.maxPrice.toLocaleString()}
              </span>
            </div>
          </label>
          <div className="flex items-end justify-end">
            <button
              type="button"
              onClick={() => {
                update({
                  search: "",
                  categories: [],
                  maxPrice: 70000,
                  transmission: [],
                  seats: null,
                  sort: "priceAsc"
                });
              }}
              className="rounded-full border border-slate-600 px-4 py-1.5 text-[11px] uppercase tracking-[0.2em] text-slate-300 hover:bg-slate-800"
            >
              Reset filters
            </button>
          </div>
        </div>
      </section>

      {/* Car grid */}
      <section className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {results.map((car) => (
          <Link
            key={car.id}
            to={`/cars/${car.id}`}
            className="hover-lift flex flex-col overflow-hidden rounded-3xl border border-slate-800/80 bg-slate-950/95"
          >
            <div className="relative h-40 overflow-hidden">
              <FavButton id={car.id} />
              <img
                src={car.images.front}
                alt={car.name}
                className="parallax h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                style={{ transform: `translateY(${parallaxOffset}px) scale(${1})` }}
                onError={(e) => {
                  e.currentTarget.src = 'https://via.placeholder.com/400x300?text=No+Image';
                }}
              />
              <div className="absolute left-3 top-3 rounded-full bg-black/70 px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-slate-100">
                {car.category}
              </div>
            </div>
            <div className="flex flex-1 flex-col justify-between px-4 py-3 text-xs">
              <div>
                <p className="text-[11px] uppercase tracking-[0.22em] text-slate-500">
                  {car.brand}
                </p>
                <p className="text-sm text-slate-100">{car.name}</p>
              </div>
              <div className="mt-3 flex items-center justify-between text-[11px] text-slate-300">
                <span>
                  {car.seats} seats · {car.transmission}
                </span>
                <span className="text-cyan-300">
                  KSh {car.pricePerDay.toLocaleString()} / day
                </span>
              </div>
            </div>
          </Link>
        ))}
      </section>
    </div>
  );
};