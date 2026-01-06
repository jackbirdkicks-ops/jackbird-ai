import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function AIDeals() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("/affiliate-products.json")
      .then((res) => res.json())
      .then((data) => setProducts(data.slice(0, 8))) // top 8 on home
      .catch(() => setProducts([]));
  }, []);

  if (!products.length) return null;

  return (
    <div className="max-w-6xl mx-auto px-4 mt-10">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold">
          🔥 AI Trending Deals
        </h2>
        <Link
          to="/deals"
          className="text-blue-600 text-sm font-medium"
        >
          View All
        </Link>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {products.map((p, i) => (
          <a
            key={i}
            href={p.link}
            target="_blank"
            rel="noreferrer"
            className="border rounded-lg p-3 hover:shadow-lg transition bg-white"
          >
            <img
              src={p.image}
              alt={p.title}
              onError={(e) => {
                e.target.src = "/no-image.png";
              }}
              className="h-28 mx-auto object-contain mb-2"
            />
            <h3 className="text-xs font-semibold line-clamp-2 mb-1">
              {p.title}
            </h3>
            <div className="flex justify-between items-center">
              <span className="font-bold text-sm">₹{p.price}</span>
              <span className="text-xs text-green-600">
                ⭐ {p.rating}
              </span>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}
