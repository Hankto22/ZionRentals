import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { cars } from "../data/carsData";
import { FavButton } from "../components/FavButton";
import { StarRating } from "../components/StarRating";
import { AddReviewModal } from "../components/AddReviewModal";
import { CarImageCarousel } from "../components/CarImageCarousel";
import { reviewState } from "../state/reviews";

export const CarDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const car = cars.find((c) => c.id === id);

  const [parallaxOffset, setParallaxOffset] = useState(0);
  const [showReviewModal, setShowReviewModal] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // scale down factor so movement is subtle
      setParallaxOffset(window.scrollY * 0.15);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!car) {
    return (
      <div className="py-10 text-center text-slate-400">
        Car not found. <Link to="/cars" className="text-cyan-300">Back to cars</Link>
      </div>
    );
  }

  const reviews = reviewState.forCar(car.id);

  return (
    <div className="space-y-8">
      <section id="overview" className="overflow-hidden rounded-[32px] border border-slate-800/80 bg-gradient-to-br from-slate-950 via-slate-950 to-slate-900 shadow-[0_40px_90px_rgba(15,23,42,0.9)]">
        <div className="grid gap-0 md:grid-cols-[1.15fr_minmax(0,1.05fr)]">
          {/* Text side */}
          <div className="flex flex-col justify-between px-6 py-8 md:px-10 md:py-12">
            <div>
              <p className="text-[11px] uppercase tracking-[0.4em] text-slate-400">
                Premium Rentals
              </p>
              <h2 className="mt-3 text-3xl font-light tracking-[0.28em] text-slate-50 md:text-4xl">
                DRIVE LUXURY.
                <br />
                LIVE FREEDOM.
              </h2>
              <p className="mt-5 max-w-md text-[13px] leading-relaxed text-slate-300">
                Experience top-tier performance with ZionRentals’ premium fleet.
                Every vehicle in our collection is selected for its power, comfort, and unmatched driving pleasure.
                Your journey deserves the best — choose a car that elevates every moment.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4 text-[11px] uppercase tracking-[0.25em] text-slate-300">
              <Link
                to={`/booking/${car.id}`}
                className="btn-neon btn-neon-pulse rounded-full bg-gradient-to-r from-cyan-400 to-emerald-400 px-6 py-2 text-[11px] font-medium text-slate-950 shadow-[0_20px_60px_rgba(34,197,94,0.55)]"
              >
                Book this car
              </Link>
              <span className="flex items-center gap-2 text-slate-400">
                <span className="h-px w-6 bg-slate-500" />
                Premium vehicles available for instant booking
              </span>
            </div>
          </div>

          {/* Image side */}
          <div className="relative overflow-hidden">
            <FavButton id={car.id} />
            <CarImageCarousel images={[car.images.front, car.images.rear, car.images.interior, car.images.top]} parallaxOffset={parallaxOffset} />
            {/* Floating metrics bar */}
            <div className="absolute inset-x-6 bottom-6 rounded-2xl border border-slate-600/70 bg-slate-950/85 px-5 py-3 text-[11px] uppercase tracking-[0.25em] text-slate-300 backdrop-blur-md">
              <div className="flex items-center justify-between gap-4">
                <Metric label="Power" value={car.powerHP.toString()} unit="HP" />
                <Metric label="Top Speed" value={car.techSpec.TopSpeed?.split(' ')[0] || 'N/A'} unit="km/h" />
                <Metric label="0–100 km/h" value={car.acceleration.toString()} unit="S" />
              </div>
            </div>
          </div>
        </div>

        {/* Bottom tabs */}
        <div className="border-t border-slate-800/80 bg-slate-950/95">
          <div className="flex items-center justify-between px-6 py-3 text-[11px] uppercase tracking-[0.28em] text-slate-400 md:px-10">
            <div className="flex gap-6">
              <button className="text-slate-50">Overview</button>
              <Link
                to={`/tech-spec/${car.id}`}
                className="hover:text-cyan-300 transition-colors"
              >
                Vehicle Specifications
              </Link>
              <button className="hover:text-cyan-300">Exterior</button>
              <button className="hover:text-cyan-300">Interior</button>
            </div>
            <span className="hidden md:inline text-slate-500">
              Scroll for more
            </span>
          </div>
        </div>
      </section>

      {/* Sticky subnav */}
      <div className="sticky top-[4.5rem] z-10 hidden bg-gradient-to-b from-[#020617] via-[#020617]/95 to-transparent py-2 lg:block">
        <div className="mx-auto flex max-w-6xl items-center gap-6 border-y border-slate-800/80 px-4 py-2 text-[11px] uppercase tracking-[0.28em] text-slate-400">
          <a href="#overview" className="hover:text-cyan-300">
            Overview
          </a>
          <a href="#spec" className="hover:text-cyan-300">
            Vehicle Specifications
          </a>
          <a href="#exterior" className="hover:text-cyan-300">
            Exterior
          </a>
          <a href="#interior" className="hover:text-cyan-300">
            Interior
          </a>
        </div>
      </div>

      {/* Sections below use IDs to link to */}
      <section id="spec">
        {/* you can render <TechSpecPage /> sections or a condensed spec block here */}
      </section>

      <section id="exterior" className="min-h-[200px]">
        {/* imagery / text */}
      </section>

      <section id="interior" className="min-h-[200px]">
        {/* imagery / text */}
      </section>

      {/* Reviews section */}
      <section id="reviews" className="space-y-3">
        <div className="flex items-center justify-between">
          <p className="text-[11px] uppercase tracking-[0.3em] text-slate-500">
            Reviews
          </p>
          <button
            onClick={() => setShowReviewModal(true)}
            className="text-[11px] uppercase tracking-[0.2em] text-cyan-300 hover:text-emerald-300"
          >
            Add Review
          </button>
        </div>

        {reviews.length === 0 && (
          <p className="text-xs text-slate-500">No reviews yet.</p>
        )}

        <div className="space-y-4">
          {reviews.map((r) => (
            <div
              key={r.id}
              className="rounded-2xl border border-slate-800 bg-slate-950 p-4"
            >
              <StarRating rating={r.rating} size={14} />
              <p className="text-sm text-slate-100 mt-1">{r.name}</p>
              <p className="text-xs text-slate-400 mt-1">{r.message}</p>
            </div>
          ))}
        </div>

        {showReviewModal && (
          <AddReviewModal carId={car.id} onClose={() => setShowReviewModal(false)} />
        )}
      </section>
    </div>
  );
};

const Metric: React.FC<{ label: string; value: string; unit: string }> = ({
  label,
  value,
  unit,
}) => (
  <div>
    <div className="text-slate-500">{label}</div>
    <div className="mt-1 text-lg font-semibold tracking-normal">
      {value} <span className="text-xs">{unit}</span>
    </div>
  </div>
);