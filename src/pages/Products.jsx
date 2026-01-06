import React from "react";
import { Link } from "react-router-dom";

const PRODUCTS = [
  {
    id: 1,
    title: "Wireless Earbuds",
    price: 1999,
    image: "wireless-earbuds.png",
  },
  {
    id: 2,
    title: "Graphic T-Shirt",
    price: 799,
    image: "graphic-tshirt.png",
  },
  {
    id: 3,
    title: "Kids Toy Pack",
    price: 1299,
    image: "kids-toy-pack.png",
  },
];

export default function Products() {
  return (
    <div className="max-w-7xl mx-auto mt-6 px-4">
      <h2 className="text-xl font-semibold mb-6">
        All Products
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {PRODUCTS.map((product) => (
          <Link
            key={product.id}
            to={`/product/${product.id}`}
            className="bg-white p-4 rounded shadow hover:shadow-lg"
          >
            <img
              src={`/products/${product.image}`}
              alt={product.title}
              className="w-full h-40 object-contain mb-3"
            />
            <h3 className="text-sm font-medium mb-1">
              {product.title}
            </h3>
            <p className="text-green-600 font-bold">
              ₹{product.price}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}
