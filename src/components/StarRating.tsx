import React from "react";

export const StarRating: React.FC<{
  rating: number;
  setRating?: (n: number) => void;
  size?: number;
}> = ({ rating, setRating, size = 18 }) => {
  return (
    <div className="flex gap-1">
      {[1,2,3,4,5].map((n) => (
        <span
          key={n}
          onClick={() => setRating && setRating(n)}
          style={{ fontSize: size }}
          className={`cursor-pointer ${
            n <= rating ? "text-yellow-400" : "text-slate-600"
          }`}
        >
          ★
        </span>
      ))}
    </div>
  );
};