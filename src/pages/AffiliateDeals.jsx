import { useEffect, useState } from "react";

export default function AffiliateDeals() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("/affiliate-products.json")
      .then((res) => res.json())
      .then((data) => {
        // add local image state per product
        const withImg = data.map((p) => ({
          ...p,
          imgSrc: p.image,
        }));
        setProducts(withImg);
      });
  }, []);

  const handleImgError = (index) => {
    setProducts((prev) =>
      prev.map((p, i) =>
        i === index ? { ...p, imgSrc: "/no-image.png" } : p
      )
    );
  };

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">
        🔥 Trending Deals for You
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {products.map((p, i) => (
          <div
            key={i}
            className="border rounded-lg p-4 shadow hover:shadow-lg transition"
          >
            <img
              src={p.imgSrc}
              alt={p.title}
              referrerPolicy="no-referrer"
              onError={() => handleImgError(i)}
              className="h-40 mx-auto object-contain mb-3"
            />

            <h2 className="font-semibold text-sm mb-2">
              {p.title}
            </h2>

            <p className="text-xs text-gray-600 mb-2 line-clamp-3">
              {p.description}
            </p>

            <div className="flex justify-between items-center mb-3">
              <span className="font-bold text-lg">₹{p.price}</span>
              <span className="text-sm text-green-600">
                ⭐ {p.rating}
              </span>
            </div>

            <a
              href={p.link}
              target="_blank"
              rel="noreferrer"
              className="block text-center bg-[#2874f0] text-white py-2 rounded"
            >
              Buy Now
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}
