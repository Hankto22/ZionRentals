interface VehicleSpecifications {
  vehicle_spec_id: number;
  manufacturer: string;
  model: string;
  year: number;
  fuel_type: string;
  engine_capacity: string;
  transmission: string;
  seating_capacity: number;
  color: string;
  features: string;
  image_url?: string;
}

interface Car {
  vehicle_id: number;
  vehicle_spec_id: number;
  rental_rate: string;
  availability: string;
  created_at: string;
  updated_at: string;
  location_id: number | null;
  VehicleSpecifications: VehicleSpecifications;
  image?: string; // Optional for mock data
}

const cars: Car[] = [
  {
    vehicle_id: 1,
    vehicle_spec_id: 1,
    rental_rate: "3500",
    availability: "available",
    created_at: "2025-11-19T15:10:34.443Z",
    updated_at: "2025-11-19T15:10:34.443Z",
    location_id: null,
    image: "https://images.pexels.com/photos/210019/pexels-photo-210019.jpeg?auto=compress&cs=tinysrgb&w=1200",
    VehicleSpecifications: {
      vehicle_spec_id: 1,
      manufacturer: "Toyota",
      model: "Corolla",
      year: 2020,
      fuel_type: "petrol",
      engine_capacity: "1800cc",
      transmission: "automatic",
      seating_capacity: 5,
      color: "White",
      features: "Air Conditioning, Bluetooth",
    },
  },
  {
    vehicle_id: 2,
    vehicle_spec_id: 2,
    rental_rate: "5000",
    availability: "available",
    created_at: "2025-11-19T15:10:34.443Z",
    updated_at: "2025-11-19T15:10:34.443Z",
    location_id: null,
    image: "https://images.pexels.com/photos/210019/pexels-photo-210019.jpeg?auto=compress&cs=tinysrgb&w=1200",
    VehicleSpecifications: {
      vehicle_spec_id: 2,
      manufacturer: "Nissan",
      model: "X-Trail",
      year: 2021,
      fuel_type: "diesel",
      engine_capacity: "2000cc",
      transmission: "manual",
      seating_capacity: 7,
      color: "Black",
      features: "4WD, Roof Rack",
    },
  },
];

function CarCard({ car }: { car: Car }) {
  const name = `${car.VehicleSpecifications.manufacturer} ${car.VehicleSpecifications.model}`;
  const type = `${car.VehicleSpecifications.transmission} • ${car.VehicleSpecifications.fuel_type}`;
  const pricePerDay = parseInt(car.rental_rate);
  const image = car.VehicleSpecifications.image_url || car.image || "https://images.pexels.com/photos/210019/pexels-photo-210019.jpeg?auto=compress&cs=tinysrgb&w=1200";

  return (
    <article className="group flex flex-col overflow-hidden rounded-[1.2rem] border border-slate-800 bg-surface shadow-lg shadow-black/40 hover:border-accent hover:shadow-[var(--shadow-glow)] transition">
      <div className="relative aspect-[4/3] overflow-hidden bg-slate-950">
        <img
          src={image}
          alt={name}
          className="h-full w-full object-cover object-center opacity-90 transition group-hover:scale-[1.03] group-hover:opacity-100"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-bg/80 via-transparent to-transparent opacity-70" />
      </div>
      <div className="flex flex-1 flex-col gap-3 p-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="text-sm font-semibold text-slate-100">
              {name}
            </h3>
            <p className="text-[11px] text-slate-500">{type}</p>
          </div>
          <div className="text-right">
            <p className="text-sm font-semibold text-accent">
              ${pricePerDay}
              <span className="text-[11px] font-normal text-slate-400">
                {" "}
                / day
              </span>
            </p>
            <p className="text-[11px] text-slate-500">Incl. all taxes</p>
          </div>
        </div>

        <div className="flex items-center justify-between text-[11px] text-slate-500">
          <span>{car.VehicleSpecifications.transmission}</span>
          <span>{car.VehicleSpecifications.seating_capacity} seats</span>
          <span>{car.VehicleSpecifications.fuel_type}</span>
        </div>

        <button className="mt-2 inline-flex items-center justify-center rounded-xl border border-slate-700 bg-slate-950/40 px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-100 hover:border-accent hover:bg-accent hover:text-accent-foreground transition">
          Details
        </button>
      </div>
    </article>
  );
}

export default function FleetSection() {
  return (
    <section id="fleet" className="bg-surface-muted border-b border-slate-900">
      <div className="container py-10 md:py-14">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[11px] uppercase tracking-[0.28em] text-slate-500">
              Featured fleet
            </p>
            <h2 className="mt-1 text-xl font-semibold text-heading sm:text-2xl">
              Standout performers.
            </h2>
          </div>
          <button className="text-[11px] uppercase tracking-[0.18em] text-slate-400 hover:text-accent transition">
            View all cars
          </button>
        </div>

        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {cars.map((car) => (
            <CarCard key={car.vehicle_id} car={car} />
          ))}
        </div>
      </div>
    </section>
  );
}