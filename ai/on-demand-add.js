import fs from "fs";
import path from "path";

const MASTER_PATH = path.resolve("./ai/amazon-master.json");
const PRODUCTS_PATH = path.resolve("./public/affiliate-products.json");
const AMAZON_TAG = "jackbird10-21";

function normalize(s=""){ return s.toLowerCase().trim(); }

export function addIfMissing(keyword){
  const master = JSON.parse(fs.readFileSync(MASTER_PATH, "utf-8"));
  const products = JSON.parse(fs.readFileSync(PRODUCTS_PATH, "utf-8"));

  // Already exists?
  const exists = products.find(p =>
    normalize(p.title).includes(normalize(keyword))
  );
  if (exists) return { added:false, product: exists };

  // Find from master
  const match = master.find(m =>
    normalize(m.title).includes(normalize(keyword))
  );
  if (!match) return { added:false, product:null };

  const product = {
    source: "amazon",
    asin: match.asin,
    title: match.title,
    description: match.title,
    price: match.price,
    rating: match.rating,
    image: match.image,
    link: `https://www.amazon.in/dp/${match.asin}/?tag=${AMAZON_TAG}`,
    status: "active",
    lastChecked: new Date().toISOString()
  };

  products.unshift(product);
  fs.writeFileSync(PRODUCTS_PATH, JSON.stringify(products, null, 2));
  return { added:true, product };
}
