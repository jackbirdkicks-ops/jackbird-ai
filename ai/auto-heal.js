import fs from "fs";
import path from "path";

const PRODUCTS_PATH = path.resolve("./public/affiliate-products.json");
const MASTER_PATH = path.resolve("./ai/amazon-master.json");
const LOG_PATH = path.resolve("./ai/auto-heal.log");

/* RULES */
const MIN_PRODUCTS = 30;     // View All minimum
const NO_DUPLICATE = true;   // ASIN/title based

function log(msg) {
  const line = `[${new Date().toISOString()}] ${msg}\n`;
  fs.appendFileSync(LOG_PATH, line);
  console.log(msg);
}

function normalize(str = "") {
  return str.toLowerCase().trim();
}

function loadJSON(p) {
  if (!fs.existsSync(p)) return [];
  return JSON.parse(fs.readFileSync(p, "utf-8"));
}

function saveJSON(p, data) {
  fs.writeFileSync(p, JSON.stringify(data, null, 2));
}

function removeDuplicates(products) {
  const seen = new Set();
  return products.filter((p) => {
    const key = p.asin
      ? p.asin
      : normalize(p.title);
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

function fixMissingFields(products) {
  return products.map((p) => ({
    status: "active",
    ...p,
    price: p.price || "NA",
    rating: p.rating || "0",
    image: p.image || "/no-image.png",
    lastChecked: new Date().toISOString(),
  }));
}

function refillProducts(products, master) {
  if (products.length >= MIN_PRODUCTS) return products;

  const need = MIN_PRODUCTS - products.length;
  const existingKeys = new Set(
    products.map((p) => p.asin || normalize(p.title))
  );

  const toAdd = master.filter(
    (m) =>
      !existingKeys.has(m.asin) &&
      !existingKeys.has(normalize(m.title))
  ).slice(0, need);

  const added = toAdd.map((m) => ({
    source: "amazon",
    asin: m.asin,
    title: m.title,
    description: m.title,
    price: m.price,
    rating: m.rating,
    image: m.image,
    link: `https://www.amazon.in/dp/${m.asin}/?tag=jackbird10-21`,
    status: "active",
    lastChecked: new Date().toISOString(),
  }));

  log(`➕ Auto-added ${added.length} products`);
  return [...products, ...added];
}

/* MAIN */
function autoHeal() {
  log("🤖 Auto-healing started");

  let products = loadJSON(PRODUCTS_PATH);
  const master = loadJSON(MASTER_PATH);

  const before = products.length;

  if (NO_DUPLICATE) {
    products = removeDuplicates(products);
  }

  products = fixMissingFields(products);
  products = refillProducts(products, master);

  saveJSON(PRODUCTS_PATH, products);

  log(`✅ Products before: ${before}`);
  log(`✅ Products after: ${products.length}`);
  log("🏁 Auto-healing completed\n");
}

autoHeal();
