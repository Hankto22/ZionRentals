import React from "react";

type Props = {
  lat: number;
  lng: number;
};

export const PickupMap: React.FC<Props> = ({ lat, lng }) => {
  const src = `https://www.google.com/maps/embed/v1/view?key=AIzaSyC0YFej877FYtZRUM0Cygc7-aPStM1ZFiU&center=${lat},${lng}&zoom=14&maptype=roadmap`;
  return (
    <div className="mt-3 overflow-hidden rounded-2xl border border-slate-800">
      <iframe
        title="Pickup Location"
        src={src}
        width="100%"
        height="220"
        loading="lazy"
        style={{ border: 0 }}
      />
    </div>
  );
};