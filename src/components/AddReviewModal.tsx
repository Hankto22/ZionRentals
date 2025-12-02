import React, { useState } from "react";
import { StarRating } from "./StarRating";
import { reviewState } from "../state/reviews";

export const AddReviewModal: React.FC<{
  carId: string;
  onClose: () => void;
}> = ({ carId, onClose }) => {
  const [name, setName] = useState("");
  const [rating, setRating] = useState(5);
  const [msg, setMsg] = useState("");

  const submit = () => {
    if (!name || !msg) return;
    reviewState.add({
      id: Math.random().toString(36).slice(2),
      carId,
      name,
      rating,
      message: msg,
      date: new Date().toISOString(),
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm flex items-center justify-center">
      <div className="rounded-3xl border border-slate-800 bg-slate-950 p-6 w-full max-w-sm space-y-4">
        <h3 className="text-lg text-slate-100">Add Review</h3>

        <input
          className="w-full rounded-full border border-slate-700 bg-slate-900 px-4 py-2 text-xs"
          placeholder="Your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <StarRating rating={rating} setRating={setRating} />

        <textarea
          className="w-full rounded-2xl border border-slate-700 bg-slate-900 px-4 py-2 text-xs"
          rows={4}
          placeholder="Write your review..."
          value={msg}
          onChange={(e) => setMsg(e.target.value)}
        />

        <div className="flex gap-2">
          <button
            onClick={submit}
            className="btn-neon flex-1 rounded-full bg-gradient-to-r from-cyan-400 to-emerald-400 py-2 text-xs text-slate-950"
          >
            Submit
          </button>
          <button
            onClick={onClose}
            className="flex-1 rounded-full border border-slate-700 py-2 text-xs text-slate-300"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};