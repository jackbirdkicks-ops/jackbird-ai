import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

const PRODUCTS = [
  { id: 1, title: "Wireless Earbuds", price: 1299, image: "/products/wireless-earbuds.png" },
  { id: 2, title: "Graphic T-Shirt", price: 499, image: "/products/graphic-tshirt.png" },
  { id: 3, title: "Silicone Kitchen Set", price: 899, image: "/products/silicon-kitchen-set.png" },
  { id: 4, title: "Kids Toy Pack", price: 349, image: "/products/kids-toy-pack.png" },
];

export default function Product() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const [added, setAdded] = useState(false);

  const product = PRODUCTS.find(p => p.id === Number(id));
  if (!product) return <div className="p-10 text-center">Product not found</div>;

  return (
    <div className="bg-gray-50 min-h-screen p-6">
      <div className="max-w-6xl mx-auto bg-white p-6 rounded shadow grid grid-cols-2 gap-10">

        <img
          src={product.image}
          alt={product.title}
          className="w-full max-h-[420px] object-contain"
        />

        <div>
          <h1 className="text-2xl font-semibold mb-3">{product.title}</h1>
          <p className="text-3xl font-bold mb-6">₹{product.price}</p>

          <div className="flex gap-4">

            {/* BUY NOW */}
            <button
              onClick={() => {
                addToCart(product);
                navigate("/cart");
              }}
              className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 font-semibold rounded"
            >
              BUY NOW
            </button>

            {/* ADD / GO TO CART */}
            <button
              onClick={() => {
                if (!added) {
                  addToCart(product);
                  setAdded(true);
                } else {
                  navigate("/cart");
                }
              }}
              className={`px-8 py-3 font-semibold rounded
                ${added ? "bg-green-500 text-white" : "bg-yellow-400 hover:bg-yellow-500"}`}
            >
              {added ? "GO TO CART" : "ADD TO CART"}
            </button>

          </div>
        </div>
      </div>
    </div>
  );
}
