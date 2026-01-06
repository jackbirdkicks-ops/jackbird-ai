import express from "express";
import fs from "fs";
import path from "path";

import { addIfMissing } from "./ai/on-demand-add.js";
import { trackClick } from "./ai/click-tracker.js";

const app = express();

/* =========================
   🔎 SEARCH → AUTO ADD
   ========================= */
app.get("/api/search-add", (req, res) => {
  try {
    const q = req.query.q || "";
    const result = addIfMissing(q);
    res.json(result);
  } catch (err) {
    console.error("search-add error:", err.message);
    res.json({ added: false, product: null });
  }
});

/* =========================
   💰 TRACK AFFILIATE CLICK
   ========================= */
app.get("/api/track-click", (req, res) => {
  try {
    const { asin, source } = req.query;
    if (!asin) {
      return res.json({ ok: false, message: "ASIN missing" });
    }

    const count = trackClick({
      asin,
      source: source || "amazon",
    });

    res.json({ ok: true, count });
  } catch (err) {
    console.error("track-click error:", err.message);
    res.json({ ok: false });
  }
});

/* =========================
   📊 ADMIN DASHBOARD API
   ========================= */
app.get("/api/dashboard", (req, res) => {
  try {
    const productsPath = path.resolve("./public/affiliate-products.json");
    const clicksPath = path.resolve("./ai/clicks.json");
    const reportPath = path.resolve("./ai/daily-report.json");

    const products = fs.existsSync(productsPath)
      ? JSON.parse(fs.readFileSync(productsPath, "utf-8"))
      : [];

    const clicks = fs.existsSync(clicksPath)
      ? JSON.parse(fs.readFileSync(clicksPath, "utf-8"))
      : {};

    const report = fs.existsSync(reportPath)
      ? JSON.parse(fs.readFileSync(reportPath, "utf-8"))
      : { status: "UNKNOWN" };

    const totalClicks = Object.values(clicks).reduce((a, b) => a + b, 0);

    const topProducts = Object.entries(clicks)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([key, count]) => ({ key, count }));

    res.json({
      products: products.length,
      clicks: totalClicks,
      health: report.status,
      topProducts,
      updatedAt: new Date().toISOString(),
    });
  } catch (err) {
    console.error("dashboard error:", err.message);
    res.json({ error: true });
  }
});

/* =========================
   🚀 START SERVER
   ========================= */
app.listen(4000, () => {
  console.log("🚀 Jackbird AI Server running on http://localhost:4000");
  console.log("🔎 Search Auto-Add API ready");
  console.log("💰 Click Tracking API ready");
  console.log("📊 Admin Dashboard API ready");
});
