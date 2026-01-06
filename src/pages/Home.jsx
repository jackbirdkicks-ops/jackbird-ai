import React from "react";
import Header from "../components/Header";
import CategoryNav from "../components/CategoryNav";
import DealsSection from "../components/DealsSection";
import AudioPlayer from "../components/AudioPlayer";
import BannerSlider from "../components/BannerSlider";
import AIDeals from "../components/AIDeals";
import OwnProducts from "../components/OwnProducts";

export default function Home() {
  return (
    <div className="bg-gray-100 min-h-screen">
      <Header />
      <CategoryNav />

      {/* BANNER SLIDER */}
      <div className="max-w-7xl mx-auto mt-4 px-4">
        <div className="rounded overflow-hidden bg-white shadow">
          <BannerSlider />
        </div>
      </div>

      {/* 🔥 AI TRENDING DEALS */}
      <AIDeals />

      {/* 🏪 OUR PRODUCTS */}
      <OwnProducts />

      <div className="max-w-7xl mx-auto px-4 mt-6">
        <DealsSection />
      </div>

      <AudioPlayer />
    </div>
  );
}
