import React, { useState } from "react";

const banners = [
  "/products/banner.png",
  "/products/banner2.png",
  "/products/banner3.png",
];

export default function HeroSlider() {
  const [index, setIndex] = useState(0);

  const prev = () =>
    setIndex((index - 1 + banners.length) % banners.length);
  const next = () =>
    setIndex((index + 1) % banners.length);

  return (
    <div className="w-full bg-white mt-3">
      <div className="relative max-w-7xl mx-auto px-4">

        <img
          src={banners[index]}
          alt="banner"
          className="w-full rounded-lg object-contain"
        />

        {/* LEFT */}
        <button
          onClick={prev}
          className="absolute left-6 top-1/2 -translate-y-1/2 bg-white p-2 rounded-full shadow"
        >
          ❮
        </button>

        {/* RIGHT */}
        <button
          onClick={next}
          className="absolute right-6 top-1/2 -translate-y-1/2 bg-white p-2 rounded-full shadow"
        >
          ❯
        </button>

      </div>
    </div>
  );
}
