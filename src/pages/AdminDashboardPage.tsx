import React, { useState } from "react";
import { fleet } from "../state/fleet";
import type { Car } from "../data/carsData";

export const AdminDashboardPage: React.FC = () => {
  const [cars, setCars] = useState(fleet.get());
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Car | null>(null);

  const handleDelete = (id: string) => {
    fleet.remove(id);
    setCars(fleet.get());
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl tracking-[0.25em] text-slate-50">
          Manage Fleet
        </h2>

        <button
          onClick={() => {
            setEditing(null);
            setShowForm(true);
          }}
          className="btn-neon rounded-full bg-gradient-to-r from-cyan-400 to-emerald-400 px-5 py-2 text-xs text-slate-900"
        >
          Add Car
        </button>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {cars.map((car) => (
          <div
            key={car.id}
            className="rounded-2xl border border-slate-800 bg-slate-950 p-3"
          >
            <img src={car.images.front} className="h-40 w-full rounded-xl object-cover" />
            <p className="mt-2 text-sm text-slate-100">{car.brand} · {car.name}</p>
            <p className="text-xs text-cyan-300">
              KSh {car.pricePerDay.toLocaleString()}
            </p>

            <div className="mt-3 flex gap-2">
              <button
                onClick={() => {
                  setEditing(car);
                  setShowForm(true);
                }}
                className="flex-1 rounded-full border border-slate-700 py-1 text-xs text-slate-300"
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete(car.id)}
                className="flex-1 rounded-full border border-red-600 py-1 text-xs text-red-400"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {showForm && (
        <CarForm
          editing={editing}
          onClose={() => setShowForm(false)}
          onSave={() => setCars(fleet.get())}
        />
      )}
    </div>
  );
};

// FORM COMPONENT

const CarForm: React.FC<{
  editing: Car | null;
  onClose: () => void;
  onSave: () => void;
}> = ({ editing, onClose, onSave }) => {
  const [car, setCar] = useState<Car>(
    editing || {
      id: "",
      name: "",
      brand: "",
      category: "",
      images: { front: "", rear: "", interior: "", top: "" },
      pricePerDay: 0,
      seats: 4,
      transmission: "Automatic",
      drive: "",
      powerHP: 0,
      acceleration: 0,
      description: "",
      techSpec: {},
    }
  );

  const save = () => {
    const carToSave = { ...car };
    if (!carToSave.id) {
      carToSave.id = Math.random().toString(36).slice(2);
    }
    if (editing) fleet.update(carToSave);
    else fleet.add(carToSave);
    onSave();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center">
      <div className="max-w-lg w-full rounded-3xl border border-slate-800 bg-slate-950 p-6 space-y-4">
        <h3 className="text-slate-100 text-lg">
          {editing ? "Edit Car" : "Add Car"}
        </h3>

        <input
          placeholder="Car name"
          className="w-full rounded-full border border-slate-700 bg-slate-900 px-4 py-2 text-xs"
          value={car.name}
          onChange={(e) => setCar({ ...car, name: e.target.value })}
        />

        <input
          placeholder="Brand"
          className="w-full rounded-full border border-slate-700 bg-slate-900 px-4 py-2 text-xs"
          value={car.brand}
          onChange={(e) => setCar({ ...car, brand: e.target.value })}
        />

        <input
          placeholder="Category"
          className="w-full rounded-full border border-slate-700 bg-slate-900 px-4 py-2 text-xs"
          value={car.category}
          onChange={(e) => setCar({ ...car, category: e.target.value })}
        />

        <input
          placeholder="Front Image URL"
          className="w-full rounded-full border border-slate-700 bg-slate-900 px-4 py-2 text-xs"
          value={car.images.front}
          onChange={(e) => setCar({ ...car, images: { ...car.images, front: e.target.value } })}
        />

        <input
          type="number"
          placeholder="Price Per Day (KSh)"
          className="w-full rounded-full border border-slate-700 bg-slate-900 px-4 py-2 text-xs"
          value={car.pricePerDay}
          onChange={(e) =>
            setCar({ ...car, pricePerDay: Number(e.target.value) })
          }
        />

        <button
          onClick={save}
          className="btn-neon w-full rounded-full bg-gradient-to-r from-cyan-400 to-emerald-400 py-2 text-xs text-slate-900"
        >
          Save
        </button>
        <button
          onClick={onClose}
          className="w-full rounded-full border border-slate-700 py-2 text-xs text-slate-300"
        >
          Cancel
        </button>
      </div>
    </div>
  );
};