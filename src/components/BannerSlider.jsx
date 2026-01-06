import { useEffect, useState } from "react";

const banners = [
  "/products/banner1.png",
  "/products/banner2.png",
  "/products/banner3.png",
];

export default function BannerSlider() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % banners.length);
    }, 3000); // 3 sec

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative w-full h-[280px] overflow-hidden">
      {/* SLIDER TRACK */}
      <div
        className="flex h-full transition-transform duration-700 ease-in-out"
        style={{
          transform: `translateX(-${index * 100}%)`,
        }}
      >
        {banners.map((img, i) => (
          <img
            key={i}
            src={img}
            alt={`banner-${i}`}
            className="w-full h-full object-cover flex-shrink-0"
          />
        ))}
      </div>
    </div>
  );
}
