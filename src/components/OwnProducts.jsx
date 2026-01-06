import { useEffect, useState } from "react";
import { useCart } from "../context/CartContext";

export default function OwnProducts() {
  const [products, setProducts] = useState([]);
  const { addToCart } = useCart();

  useEffect(() => {
    fetch("/own-products.json")
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch(() => setProducts([]));
  }, []);

  if (!products.length) return null;

  return (
    <div className="max-w-6xl mx-auto px-4 mt-10">
      <h2 className="text-xl font-bold mb-4">
        🏪 Our Products
      </h2>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {products.map((p) => (
          <div
            key={p.id}
            className="border rounded-lg p-3 bg-white hover:shadow-lg transition"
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
            <div className="flex justify-between items-center mb-2">
              <span className="font-bold text-sm">₹{p.price}</span>
              <span className="text-xs text-green-600">
                ⭐ {p.rating}
              </span>
            </div>
            <button
              onClick={() => addToCart({ ...p, qty: 1 })}
              className="w-full bg-[#2874f0] text-white text-sm py-1 rounded"
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
