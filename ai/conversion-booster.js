import fs from "fs";
import path from "path";

const PRODUCTS_PATH = path.resolve("./public/affiliate-products.json");
const LOG_PATH = path.resolve("./ai/conversion-booster.log");

// Tunables (safe defaults)
const HIGH_RATING = 4.3;
const TRENDING_SCORE = 4.4;   // rating threshold for "Best Seller"
const PRICE_PSYCH = true;     // ₹1999 formatting
const MAX_LIMITED = 6;        // how many get "Limited Stock"

function log(msg){
  const line = `[${new Date().toISOString()}] ${msg}\n`;
  fs.appendFileSync(LOG_PATH, line);
  console.log(msg);
}

function formatPrice(p){
  if (!PRICE_PSYCH) return p;
  const n = parseInt(String(p).replace(/[^\d]/g,""),10);
  if (!n || n < 100) return p;
  const tail = n % 1000;
  if (tail === 999) return n;
  return n - tail + 999; // 1999, 2999 style
}

function main(){
  if (!fs.existsSync(PRODUCTS_PATH)) {
    log("No products file found");
    return;
  }
  const products = JSON.parse(fs.readFileSync(PRODUCTS_PATH,"utf-8"));

  // 1) Enrich fields
  let limitedCount = 0;
  const enriched = products.map(p => {
    const rating = parseFloat(p.rating || "0");
    const boosted = { ...p };

    // Price psychology
    boosted.price = formatPrice(boosted.price);

    // Badges
    boosted.badges = boosted.badges || [];
    boosted.urgencyText = "";

    if (rating >= TRENDING_SCORE && !boosted.badges.includes("Best Seller")) {
      boosted.badges.push("Best Seller");
    } else if (rating >= HIGH_RATING && !boosted.badges.includes("Trending")) {
      boosted.badges.push("Trending");
    }

    if (limitedCount < MAX_LIMITED && rating >= HIGH_RATING) {
      boosted.urgencyText = "High demand • Limited stock";
      limitedCount++;
    }

    boosted.highlight = rating >= HIGH_RATING; // UI can highlight star later
    boosted.lastBoosted = new Date().toISOString();
    return boosted;
  });

  // 2) Smart ordering: Best converters up
  enriched.sort((a,b)=>{
    const ra = parseFloat(a.rating||"0");
    const rb = parseFloat(b.rating||"0");
    const ba = (a.badges||[]).length;
    const bb = (b.badges||[]).length;
    return (rb*2 + bb) - (ra*2 + ba);
  });

  fs.writeFileSync(PRODUCTS_PATH, JSON.stringify(enriched,null,2));
  log(`Boosted ${enriched.length} products`);
}

main();
