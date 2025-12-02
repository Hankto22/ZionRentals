import React, { useEffect, useState } from "react";

export const Toast: React.FC<{ text: string }> = ({ text }) => {
  const [show, setShow] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setShow(false), 3000);
    return () => clearTimeout(t);
  }, []);

  if (!show) return null;

  return (
    <div className="fixed right-5 top-20 z-50 animate-fadeIn">
      <div className="rounded-xl bg-slate-900 border border-slate-700 px-4 py-2 text-xs text-slate-200 shadow-xl">
        {text}
      </div>
    </div>
  );
};