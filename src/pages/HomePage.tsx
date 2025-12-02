import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { cars } from "../data/carsData";
import { FavButton } from "../components/FavButton";
import CloudinaryDragDrop from "../components/CloudinaryDragDrop";
import ImageGallery from "../components/ImageGallery";

const featuredCars = cars.slice(0, 3).map(car => ({
  ...car,
  tag: car.category === "Luxury" ? "Luxury Performance" :
       car.category === "Sports" ? "Sports Icon" :
       car.category === "Electric" ? "Electric Performance" : car.category
}));

export const HomePage: React.FC = () => {
  return (
    <div className="space-y-10">
      {/* HERO */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="overflow-hidden rounded-[32px] border border-slate-800/80 bg-gradient-to-br from-slate-950 via-slate-950 to-slate-900 shadow-[0_40px_90px_rgba(15,23,42,0.9)]"
      >
        <div className="grid gap-0 md:grid-cols-[1.15fr_minmax(0,1.05fr)]">
          {/* Left: copy + search */}
          <div className="flex flex-col justify-between px-6 py-8 md:px-10 md:py-12">
            <div>
              <p className="text-[11px] uppercase tracking-[0.4em] text-slate-400">
                ZionRentals · Premium Fleet
              </p>
              <h1 className="mt-3 text-3xl font-light tracking-[0.28em] text-slate-50 md:text-4xl">
                DRIVE LUXURY.
                <br />
                LIVE FREEDOM.
              </h1>
              <p className="mt-5 max-w-md text-[13px] leading-relaxed text-slate-300">
                Book high-end vehicles in Nairobi with flexible packages,
                transparent pricing, and concierge-level service. From airport
                pickups to weekend escapes, ZionRentals keeps you moving in
                style.
              </p>
            </div>

            {/* Quick search strip */}
            <div className="mt-8 space-y-3">
              <div className="rounded-2xl border border-slate-700/80 bg-slate-950/80 p-3 text-xs text-slate-200">
                <div className="grid gap-3 md:grid-cols-[1.2fr_1fr_1fr_auto]">
                  <label className="flex flex-col gap-1">
                    <span className="text-[10px] uppercase tracking-[0.2em] text-slate-500">
                      Pickup location
                    </span>
                    <input
                      placeholder="Nairobi, Kenya"
                      className="rounded-full border border-slate-700 bg-slate-900/80 px-3 py-1.5 text-[11px] outline-none"
                    />
                  </label>
                  <label className="flex flex-col gap-1">
                    <span className="text-[10px] uppercase tracking-[0.2em] text-slate-500">
                      From
                    </span>
                    <input
                      type="date"
                      className="rounded-full border border-slate-700 bg-slate-900/80 px-3 py-1.5 text-[11px] outline-none"
                    />
                  </label>
                  <label className="flex flex-col gap-1">
                    <span className="text-[10px] uppercase tracking-[0.2em] text-slate-500">
                      To
                    </span>
                    <input
                      type="date"
                      className="rounded-full border border-slate-700 bg-slate-900/80 px-3 py-1.5 text-[11px] outline-none"
                    />
                  </label>
                  <div className="flex items-end">
                    <Link
                      to="/cars"
                      className="btn-neon btn-neon-pulse inline-flex w-full items-center justify-center rounded-full bg-gradient-to-r from-cyan-400 to-emerald-400 px-4 py-2 text-[11px] font-medium text-slate-950"
                    >
                      Find cars
                    </Link>
                  </div>
                </div>
              </div>
              <p className="text-[11px] text-slate-500">
                Popular: Luxury sedans · SUVs · Chauffeur service
              </p>
            </div>
          </div>

          {/* Right: hero image */}
          <div className="relative overflow-hidden">
            <img
              src={featuredCars[0].images.front}
              alt={featuredCars[0].name}
              className="parallax h-full w-full object-cover"
            />
            <div className="absolute inset-x-6 bottom-6 rounded-2xl border border-slate-600/70 bg-slate-950/85 px-5 py-3 text-[11px] uppercase tracking-[0.25em] text-slate-300 backdrop-blur-md">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <div className="text-slate-500">From</div>
                  <div className="mt-1 text-base font-semibold tracking-normal">
                    KSh 65,000 <span className="text-xs">/ day</span>
                  </div>
                </div>
                <div>
                  <div className="text-slate-500">Location</div>
                  <div className="mt-1 text-base font-semibold tracking-normal">
                    Nairobi
                  </div>
                </div>
                <div>
                  <div className="text-slate-500">Category</div>
                  <div className="mt-1 text-base font-semibold tracking-normal">
                    Luxury Performance
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* FEATURED FLEET */}
      <motion.section
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="space-y-4"
      >
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-[11px] uppercase tracking-[0.3em] text-slate-500">
              Featured Fleet
            </p>
            <p className="text-sm text-slate-300">
              Handpicked vehicles for your next trip.
            </p>
          </div>
          <Link
            to="/cars"
            className="text-[11px] uppercase tracking-[0.25em] text-cyan-300 hover:text-emerald-300"
          >
            Browse all
          </Link>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {featuredCars.map((car) => (
            <Link
              key={car.id}
              to={`/cars/${car.id}`}
              className="hover-lift group flex flex-col overflow-hidden rounded-3xl border border-slate-800/80 bg-slate-950/80"
            >
              <div className="relative h-40 overflow-hidden">
                <FavButton id={car.id} />
                <img
                  src={car.images.front}
                  alt={car.name}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute left-3 top-3 rounded-full bg-black/60 px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-slate-100">
                  {car.tag}
                </span>
              </div>
              <div className="flex flex-1 flex-col justify-between px-4 py-3 text-xs">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.22em] text-slate-400">
                    {car.brand}
                  </p>
                  <p className="text-sm text-slate-100">{car.name}</p>
                </div>
                <div className="mt-3 flex items-center justify-between text-[11px] text-slate-300">
                  <span>From</span>
                  <span className="text-cyan-300">
                    KSh {car.pricePerDay.toLocaleString()} / day
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </motion.section>

      {/* CTA STRIP */}
      <motion.section
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="rounded-3xl border border-slate-800/80 bg-slate-950/95 px-6 py-5 md:px-10 md:py-6"
      >
        <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
          <div>
            <p className="text-[11px] uppercase tracking-[0.3em] text-slate-500">
              Need something specific?
            </p>
            <p className="text-sm text-slate-200">
              Talk to our team for custom requests, long-term rentals, or
              chauffeur-driven options.
            </p>
          </div>
          <Link
            to="/contact"
            className="btn-neon rounded-full bg-gradient-to-r from-cyan-400 to-emerald-400 px-6 py-2 text-[11px] font-medium text-slate-950"
          >
            Contact ZionRentals
          </Link>
        </div>
      </motion.section>

      {/* Cloudinary Upload Test */}
      <motion.section
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="rounded-3xl border border-slate-800/80 bg-slate-950/95 px-6 py-5 md:px-10 md:py-6"
      >
        <div className="text-center">
          <p className="text-[11px] uppercase tracking-[0.3em] text-slate-500 mb-4">
            Test Image Upload
          </p>
          <CloudinaryDragDrop />
        </div>
      </motion.section>

      {/* Image Gallery */}
      <motion.section
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="rounded-3xl border border-slate-800/80 bg-slate-950/95 px-6 py-5 md:px-10 md:py-6"
      >
        <div>
          <p className="text-[11px] uppercase tracking-[0.3em] text-slate-500 mb-4">
            Uploaded Images Gallery
          </p>
          <ImageGallery />
        </div>
      </motion.section>
    </div>
  );
};