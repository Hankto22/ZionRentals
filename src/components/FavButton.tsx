import React, { useState } from "react";
import { favorites } from "../state/favorites";

export const FavButton: React.FC<{ id: string }> = ({ id }) => {
  const [saved, setSaved] = useState(favorites.get().includes(id));

  const toggle = () => {
    favorites.toggle(id);
    setSaved(!saved);
  };

  return (
    <button
      onClick={toggle}
      className="absolute right-3 top-3 rounded-full bg-black/60 p-2 text-sm"
    >
      {saved ? "❤️" : "🤍"}
    </button>
  );
};