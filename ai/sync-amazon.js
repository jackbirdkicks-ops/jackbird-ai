import fs from "fs";
import path from "path";

// future: Amazon PA-API client yahin lagega

const PRODUCTS_PATH = path.resolve("./public/affiliate-products.json");

function syncAmazonProducts(apiResponse) {
  const products = JSON.parse(fs.readFileSync(PRODUCTS_PATH, "utf-8"));

  const updated = products.map((p) => {
    if (p.source !== "amazon") return p;

    const live = apiResponse.find(
      (a) => a.asin === p.asin
    );

    if (!live) {
      return {
        ...p,
        status: "removed",
        lastChecked: new Date().toISOString(),
      };
    }

    return {
      ...p,
      price: live.price,
      rating: live.rating,
      status: "active",
      lastChecked: new Date().toISOString(),
    };
  });

  fs.writeFileSync(PRODUCTS_PATH, JSON.stringify(updated, null, 2));
}
