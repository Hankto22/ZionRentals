import React, { useState, useMemo } from "react";
import { useParams } from "react-router-dom";
import { cars } from "../data/carsData";
import { PickupMap } from "../components/PickupMap";
import { requestNotificationPermission, showLocalNotification } from "../utils/webPush";
import { PaystackPayment } from "../components/PaystackPayment";
import { MpesaPayment } from "../components/MpesaPayment";
import { CardPayment } from "../components/CardPayment";

export const BookingPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();

  const car = cars.find((c) => c.id === id);

  const [step, setStep] = useState(1);

  const [pickup, setPickup] = useState("");
  const [dropoff, setDropoff] = useState("");
  const [pickupLocation, setPickupLocation] = useState("Nairobi, Kenya");
  const [fullname, setFullname] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [method, setMethod] = useState("mpesa");

  const [chauffeur, setChauffeur] = useState(false);
  const [insurance, setInsurance] = useState(false);
  const [babySeat, setBabySeat] = useState(false);
  const [airport, setAirport] = useState(false);

  const days = useMemo(() => {
    if (!pickup || !dropoff) return 0;
    const start = new Date(pickup);
    const end = new Date(dropoff);
    const diff = Math.ceil((end.getTime() - start.getTime()) / (1000 * 3600 * 24));
    return diff > 0 ? diff : 0;
  }, [pickup, dropoff]);

  if (!car) {
    return <div className="py-10 text-center text-slate-400">Car not found.</div>;
  }

  const extraFees =
    (chauffeur ? 8000 * days : 0) +
    (insurance ? 4000 : 0) +
    (babySeat ? 1200 : 0) +
    (airport ? 1500 : 0);

  const total = car.pricePerDay * days;
  const grandTotal = total + extraFees;

  return (
    <div className="space-y-8">
      <p className="text-[11px] uppercase tracking-[0.3em] text-slate-500">
        Booking
      </p>
      <h2 className="text-2xl font-light tracking-[0.25em] text-slate-50">
        Reserve {car.name}
      </h2>

      <div className="rounded-3xl border border-slate-800/80 bg-slate-950/95 p-6">
        {/* STEP PROGRESS */}
        <div className="flex gap-4 text-[10px] uppercase tracking-[0.25em] text-slate-400 mb-6">
          <span className={step === 1 ? "text-cyan-300" : ""}>1. Trip details</span>
          <span className={step === 2 ? "text-cyan-300" : ""}>2. Your info</span>
          <span className={step === 3 ? "text-cyan-300" : ""}>3. Payment</span>
        </div>

        {/* STEP 1 */}
        {step === 1 && (
          <div className="space-y-4">
            <div>
              <label className="text-xs">Pick-up date</label>
              <input
                type="date"
                value={pickup}
                onChange={(e) => setPickup(e.target.value)}
                className="mt-1 w-full rounded-full border border-slate-700 bg-slate-900/80 px-3 py-2 text-xs"
              />
            </div>

            <div>
              <label className="text-xs">Drop-off date</label>
              <input
                type="date"
                value={dropoff}
                onChange={(e) => setDropoff(e.target.value)}
                className="mt-1 w-full rounded-full border border-slate-700 bg-slate-900/80 px-3 py-2 text-xs"
              />
            </div>

            <div>
              <label className="text-xs">Pickup location</label>
              <input
                className="mt-1 w-full rounded-full border border-slate-700 bg-slate-900/80 px-3 py-2 text-xs"
                placeholder="Nairobi, Kenya"
                value={pickupLocation}
                onChange={(e) => setPickupLocation(e.target.value)}
              />
            </div>

            <PickupMap lat={-1.286389} lng={36.817223} />

            <div className="mt-6 space-y-3">
              <label className="flex items-center gap-3 text-xs">
                <input type="checkbox" checked={chauffeur} onChange={() => setChauffeur(!chauffeur)} />
                Chauffeur service (+ KSh 8,000/day)
              </label>

              <label className="flex items-center gap-3 text-xs">
                <input type="checkbox" checked={insurance} onChange={() => setInsurance(!insurance)} />
                Premium insurance (+ KSh 4,000)
              </label>

              <label className="flex items-center gap-3 text-xs">
                <input type="checkbox" checked={babySeat} onChange={() => setBabySeat(!babySeat)} />
                Baby seat (+ KSh 1,200)
              </label>

              <label className="flex items-center gap-3 text-xs">
                <input type="checkbox" checked={airport} onChange={() => setAirport(!airport)} />
                Airport pickup (+ KSh 1,500)
              </label>
            </div>

            <button
              disabled={days <= 0}
              onClick={() => setStep(2)}
              className="btn-neon mt-4 w-full rounded-full bg-gradient-to-r from-cyan-400 to-emerald-400 px-6 py-2 text-xs text-slate-900 disabled:opacity-30"
            >
              Continue →
            </button>
          </div>
        )}

        {/* STEP 2 */}
        {step === 2 && (
          <div className="space-y-4">
            <div>
              <label className="text-xs">Full name</label>
              <input
                value={fullname}
                onChange={(e) => setFullname(e.target.value)}
                className="mt-1 w-full rounded-full border border-slate-700 bg-slate-900/80 px-3 py-2 text-xs"
                placeholder="Your full name"
              />
            </div>

            <div>
              <label className="text-xs">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1 w-full rounded-full border border-slate-700 bg-slate-900/80 px-3 py-2 text-xs"
                placeholder="your@email.com"
              />
            </div>

            <div>
              <label className="text-xs">Phone number</label>
              <input
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="mt-1 w-full rounded-full border border-slate-700 bg-slate-900/80 px-3 py-2 text-xs"
                placeholder="+254..."
              />
            </div>

            <button
              disabled={!fullname || !email || !phone}
              onClick={() => setStep(3)}
              className="btn-neon mt-4 w-full rounded-full bg-gradient-to-r from-cyan-400 to-emerald-400 px-6 py-2 text-xs text-slate-900 disabled:opacity-30"
            >
              Continue →
            </button>
          </div>
        )}

        {/* STEP 3 */}
        {step === 3 && (
          <div className="space-y-4">
            <p className="text-xs text-slate-400">Payment method</p>

            <select
              value={method}
              onChange={(e) => setMethod(e.target.value)}
              className="w-full rounded-full border border-slate-700 bg-slate-900/80 px-3 py-2 text-xs text-slate-100"
            >
              <option value="mpesa">Mpesa</option>
              <option value="card">Credit / Debit Card</option>
              <option value="paystack">Paystack</option>
              <option value="cash">Pay On Pickup</option>
            </select>

            <div className="rounded-2xl border border-slate-800/80 bg-slate-900/80 p-4 text-xs">
              <p className="text-slate-400">Trip summary</p>
              <div className="mt-3 space-y-1 text-slate-300">
                <p>{days} day(s) × KSh {car.pricePerDay.toLocaleString()}</p>
                <p className="mt-2 text-xs text-slate-400">
                  Extras: KSh {extraFees.toLocaleString()}
                </p>
                <p className="mt-3 text-sm font-bold text-slate-100">
                  Grand Total: KSh {grandTotal.toLocaleString()}
                </p>
              </div>
            </div>

            {method === "mpesa" && <MpesaPayment amount={grandTotal} />}
            {method === "card" && <CardPayment amount={grandTotal} />}
            {method === "paystack" && <PaystackPayment amount={grandTotal} email={email} />}
            {method === "cash" && (
              <button
                onClick={async () => {
                  await requestNotificationPermission();
                  showLocalNotification("ZionRentals", "Your booking has been confirmed.");
                  alert("Booking confirmed (demo).");
                }}
                className="btn-neon w-full rounded-full bg-gradient-to-r from-cyan-400 to-emerald-400 px-6 py-2 text-xs text-slate-900"
              >
                Confirm Booking
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};