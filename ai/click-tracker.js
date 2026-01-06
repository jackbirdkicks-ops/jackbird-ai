import fs from "fs";
import path from "path";

const PRODUCTS_PATH = path.resolve("./public/affiliate-products.json");
const CLICKS_PATH = path.resolve("./ai/clicks.json");

function load(p, def){
  if (!fs.existsSync(p)) return def;
  return JSON.parse(fs.readFileSync(p, "utf-8"));
}
function save(p, d){ fs.writeFileSync(p, JSON.stringify(d, null, 2)); }

export function trackClick({ asin, source="amazon" }) {
  const clicks = load(CLICKS_PATH, {});
  const key = `${source}:${asin}`;
  clicks[key] = (clicks[key] || 0) + 1;
  save(CLICKS_PATH, clicks);
  return clicks[key];
}
