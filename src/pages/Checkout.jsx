import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useOrders } from "../context/OrderContext";

export default function Checkout() {
  const navigate = useNavigate();
  const { cartItems, clearCart } = useCart();
  const { placeOrder } = useOrders();

  const [address, setAddress] = useState({
    name: "",
    mobile: "",
    pincode: "",
    city: "",
    state: "",
    addressLine: "",
  });

  const totalPrice = cartItems.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  const handleChange = (e) => {
    setAddress({ ...address, [e.target.name]: e.target.value });
  };

  const handlePlaceOrder = () => {
    placeOrder({
      items: cartItems,
      total: totalPrice,
      address,
    });

    clearCart();
    navigate("/order-success");
  };

  if (cartItems.length === 0) {
    return (
      <div className="max-w-4xl mx-auto mt-10 bg-white p-10 rounded shadow text-center">
        <h2 className="text-xl font-semibold">No items in cart</h2>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto mt-6 flex gap-6">

      {/* ADDRESS */}
      <div className="w-2/3 bg-white p-6 rounded shadow">
        <h2 className="text-xl font-semibold mb-6">Delivery Address</h2>

        <div className="grid grid-cols-2 gap-4">
          <input name="name" placeholder="Full Name" onChange={handleChange} className="border p-2" />
          <input name="mobile" placeholder="Mobile Number" onChange={handleChange} className="border p-2" />
          <input name="pincode" placeholder="Pincode" onChange={handleChange} className="border p-2" />
          <input name="city" placeholder="City" onChange={handleChange} className="border p-2" />
          <input name="state" placeholder="State" onChange={handleChange} className="border p-2" />
          <textarea
            name="addressLine"
            placeholder="Address (Area & Street)"
            onChange={handleChange}
            className="border p-2 col-span-2"
          />
        </div>
      </div>

      {/* SUMMARY */}
      <div className="w-1/3 bg-white p-6 rounded shadow h-fit">
        <h3 className="font-semibold border-b pb-3 mb-4">ORDER SUMMARY</h3>

        {cartItems.map((item) => (
          <div key={item.id} className="flex justify-between mb-2 text-sm">
            <span>{item.title} × {item.qty}</span>
            <span>₹{item.price * item.qty}</span>
          </div>
        ))}

        <div className="flex justify-between font-semibold border-t pt-4 mt-4">
          <span>Total</span>
          <span>₹{totalPrice}</span>
        </div>

        <button
          onClick={handlePlaceOrder}
          className="w-full bg-[#fb641b] text-white py-3 mt-6 font-semibold rounded"
        >
          PLACE ORDER
        </button>
      </div>

    </div>
  );
}
