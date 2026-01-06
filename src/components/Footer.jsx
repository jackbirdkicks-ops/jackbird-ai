import React from "react";

export default function Footer(){
  return (
    <footer className="bg-white mt-12 border-t">
      <div className="max-w-[1300px] mx-auto px-4 py-8 text-sm text-gray-700">
        <div className="grid grid-cols-4 gap-6">
          <div>
            <h4 className="font-semibold mb-2">About</h4>
            <p className="text-gray-500">Jackbird — demo marketplace</p>
          </div>
          <div>
            <h4 className="font-semibold mb-2">Help</h4>
            <div>Payments</div>
            <div>Shipping</div>
          </div>
          <div>
            <h4 className="font-semibold mb-2">Policy</h4>
            <div>Return Policy</div>
          </div>
          <div>
            <h4 className="font-semibold mb-2">Follow</h4>
            <div>Instagram</div>
            <div>Facebook</div>
          </div>
        </div>
        <div className="mt-6 text-center text-xs text-gray-400">© Jackbird demo</div>
      </div>
    </footer>
  );
}
