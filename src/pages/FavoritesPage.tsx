import React from "react";
import { favorites } from "../state/favorites";
import { cars } from "../data/carsData";
import { Link } from "react-router-dom";

export const FavoritesPage: React.FC = () => {
  const favs = favorites.get();
  const list = cars.filter((c) => favs.includes(c.id));

  return (
    <div className="space-y-4">
      <h2 className="text-xl tracking-[0.25em] text-slate-50">My Favorites</h2>

      {list.length === 0 && (
        <p className="text-xs text-slate-400">
          No favorites yet. Browse cars and tap the heart!
        </p>
      )}

      <div className="grid gap-4 md:grid-cols-3">
        {list.map((car) => (
          <Link
            to={`/cars/${car.id}`}
            key={car.id}
            className="rounded-2xl border border-slate-800 bg-slate-950"
          >
            <img src={car.images.front} className="h-40 w-full rounded-t-2xl object-cover" />
            <div className="p-3 text-xs">
              <p className="text-slate-500">{car.brand}</p>
              <p className="text-slate-100">{car.name}</p>
              <p className="text-cyan-300 mt-2">
                KSh {car.pricePerDay.toLocaleString()} / day
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};