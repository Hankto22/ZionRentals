import React from "react";

export const CarImageCarousel: React.FC<{ images: string[]; parallaxOffset: number }> = ({ images, parallaxOffset }) => {
  return (
    <div className="carousel w-full rounded-3xl overflow-hidden">
      {images.map((img, i) => (
        <div id={`slide-${i}`} key={i} className="carousel-item relative w-full">
          <img
            src={img}
            className="parallax w-full h-72 object-cover"
            style={{ transform: `translateY(${parallaxOffset}px)` }}
            onError={(e) => {
              e.currentTarget.src = 'https://placehold.co/1600x900?text=No+Image';
            }}
          />

          <div className="absolute flex justify-between transform -translate-y-1/2 left-3 right-3 top-1/2">
            <a
              href={`#slide-${i === 0 ? images.length - 1 : i - 1}`}
              className="btn btn-circle btn-sm"
            >
              ❮
            </a>
            <a
              href={`#slide-${(i + 1) % images.length}`}
              className="btn btn-circle btn-sm"
            >
              ❯
            </a>
          </div>
        </div>
      ))}
    </div>
  );
};