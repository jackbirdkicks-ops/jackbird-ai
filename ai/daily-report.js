import fs from "fs";
import path from "path";

const PRODUCTS_PATH = path.resolve("./public/affiliate-products.json");
const REPORT_TXT = path.resolve("./ai/daily-report.txt");
const REPORT_JSON = path.resolve("./ai/daily-report.json");

function normalize(str = "") {
  return str.toLowerCase().trim();
}

function loadProducts() {
  if (!fs.existsSync(PRODUCTS_PATH)) return [];
  return JSON.parse(fs.readFileSync(PRODUCTS_PATH, "utf-8"));
}

function analyze(products) {
  const seen = new Set();
  let duplicates = 0;
  let missingImage = 0;
  let missingPrice = 0;
  let missingRating = 0;
  let removed = 0;

  for (const p of products) {
    const key = p.asin ? p.asin : normalize(p.title);
    if (seen.has(key)) duplicates++;
    else seen.add(key);

    if (!p.image || p.image === "/no-image.png") missingImage++;
    if (!p.price || p.price === "NA") missingPrice++;
    if (!p.rating || p.rating === "0") missingRating++;
    if (p.status === "removed") removed++;
  }

  const total = products.length;
  const active = products.filter(p => p.status !== "removed").length;
  const viewAllReady = active >= 30;

  return {
    date: new Date().toISOString(),
    totalProducts: total,
    activeProducts: active,
    removedProducts: removed,
    duplicates,
    missingImage,
    missingPrice,
    missingRating,
    viewAllReady,
    status: viewAllReady && duplicates === 0 ? "HEALTHY" : "NEEDS_ATTENTION"
  };
}

function writeReports(summary) {
  const lines = [
    `DATE: ${summary.date}`,
    `STATUS: ${summary.status}`,
    `TOTAL PRODUCTS: ${summary.totalProducts}`,
    `ACTIVE PRODUCTS: ${summary.activeProducts}`,
    `REMOVED PRODUCTS: ${summary.removedProducts}`,
    `DUPLICATES: ${summary.duplicates}`,
    `MISSING IMAGE: ${summary.missingImage}`,
    `MISSING PRICE: ${summary.missingPrice}`,
    `MISSING RATING: ${summary.missingRating}`,
    `VIEW ALL READY (>=30): ${summary.viewAllReady ? "YES" : "NO"}`
  ].join("\n");

  fs.writeFileSync(REPORT_TXT, lines);
  fs.writeFileSync(REPORT_JSON, JSON.stringify(summary, null, 2));
}

function main() {
  const products = loadProducts();
  const summary = analyze(products);
  writeReports(summary);
  console.log("📊 Daily report generated:", summary.status);
}

main();
