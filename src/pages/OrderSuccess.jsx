import React from "react";
import { Link } from "react-router-dom";

export default function OrderSuccess() {
  const orderId = "JACK" + Math.floor(100000 + Math.random() * 900000);

  return (
    <div className="min-h-[70vh] flex items-center justify-center bg-gray-100 px-4">
      <div className="bg-white max-w-md w-full p-8 rounded shadow text-center">

        {/* SUCCESS ICON */}
        <div className="flex justify-center mb-4">
          <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center">
            <span className="text-green-600 text-3xl">✔</span>
          </div>
        </div>

        <h2 className="text-2xl font-semibold mb-2">
          Order Placed Successfully
        </h2>

        <p className="text-gray-600 mb-4">
          Thank you for shopping with Jackbird
        </p>

        <div className="bg-gray-50 border rounded p-3 mb-6 text-sm">
          <span className="text-gray-500">Order ID:</span>{" "}
          <span className="font-semibold">{orderId}</span>
        </div>

        <Link
          to="/"
          className="inline-block bg-[#2874f0] text-white px-6 py-3 rounded font-semibold"
        >
          Continue Shopping
        </Link>
      </div>
    </div>
  );
}
