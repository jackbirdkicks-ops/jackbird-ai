import React from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Cart() {
  const {
    cartItems,
    increaseQty,
    decreaseQty,
    removeFromCart,
  } = useCart();

  const totalAmount = cartItems.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  if (cartItems.length === 0) {
    return (
      <div className="max-w-4xl mx-auto mt-10 bg-white p-6 rounded shadow text-center">
        <h2 className="text-xl font-semibold mb-4">
          Your Cart is Empty
        </h2>
        <Link to="/" className="text-blue-600 underline">
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto mt-6 px-4 grid grid-cols-1 md:grid-cols-3 gap-6">
      
      {/* LEFT: CART ITEMS */}
      <div className="md:col-span-2 bg-white p-6 rounded shadow">
        <h2 className="text-xl font-semibold mb-6">
          My Cart ({cartItems.length} items)
        </h2>

        {cartItems.map((item) => (
          <div
            key={item.id}
            className="flex justify-between border-b py-4"
          >
            <div className="flex gap-4">
              <img
                src={
                  item.image?.startsWith("http")
                    ? item.image
                    : item.image?.startsWith("/")
                    ? item.image
                    : `/products/${item.image}`
                }
                alt={item.title}
                className="w-24 h-24 object-contain"
              />

              <div>
                <h3 className="font-medium">
                  {item.title}
                </h3>

                <p className="text-green-600 font-semibold">
                  ₹{item.price}
                </p>

                {/* QTY CONTROLS */}
                <div className="flex items-center gap-3 mt-2">
                  <button
                    onClick={() => decreaseQty(item.id)}
                    className="w-8 h-8 border flex items-center justify-center"
                  >
                    −
                  </button>

                  <span className="min-w-[20px] text-center">
                    {item.qty}
                  </span>

                  <button
                    onClick={() => increaseQty(item.id)}
                    className="w-8 h-8 border flex items-center justify-center"
                  >
                    +
                  </button>
                </div>

                <p className="mt-2 text-sm text-gray-600">
                  Item Total:{" "}
                  <span className="font-semibold">
                    ₹{item.price * item.qty}
                  </span>
                </p>
              </div>
            </div>

            <button
              onClick={() => removeFromCart(item.id)}
              className="text-red-500 text-sm"
            >
              Remove
            </button>
          </div>
        ))}

        <Link
          to="/"
          className="inline-block mt-4 text-blue-600"
        >
          Continue Shopping
        </Link>
      </div>

      {/* RIGHT: PRICE DETAILS */}
      <div className="bg-white p-6 rounded shadow h-fit">
        <h3 className="text-lg font-semibold border-b pb-3 mb-4">
          PRICE DETAILS
        </h3>

        <div className="flex justify-between mb-3">
          <span>Price ({cartItems.length} items)</span>
          <span>₹{totalAmount}</span>
        </div>

        <div className="flex justify-between mb-3">
          <span>Delivery Charges</span>
          <span className="text-green-600">FREE</span>
        </div>

        <div className="flex justify-between text-lg font-semibold border-t pt-3">
          <span>Total Amount</span>
          <span className="text-green-600">
            ₹{totalAmount}
          </span>
        </div>

        <Link
          to="/checkout"
          className="block mt-6 bg-[#fb641b] text-white text-center py-3 rounded font-semibold"
        >
          Place Order
        </Link>
      </div>
    </div>
  );
}
