import fs from "fs";
import axios from "axios";
import "dotenv/config";
import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

const AMAZON_TAG = process.env.AMAZON_TAG || "jackbird10-21";

// 👉 Demo trending list (Phase 1)
// Later hum Amazon API / scraping replace kar denge
async function fetchTrendingProducts() {
  return [
    {
      title: "boAt Rockerz 255 Pro+ Bluetooth Headset",
      price: "1499",
      rating: "4.2",
      asin: "B08TV2P1N8",
      image:
        "https://m.media-amazon.com/images/I/61u1VALn6JL._SX522_.jpg",
    },
    {
      title: "Echo Dot (5th Gen) Smart Speaker",
      price: "5499",
      rating: "4.4",
      asin: "B09B8V1LZ3",
      image:
        "https://m.media-amazon.com/images/I/61u48FEsG-L._SX522_.jpg",
    },
    {
      title: "Redmi 12C Smartphone",
      price: "8499",
      rating: "4.1",
      asin: "B0BYN4W2ZP",
      image:
        "https://m.media-amazon.com/images/I/81itQPVn-GL._SX679_.jpg",
    },
  ];
}

// 👉 Ask AI to pick best products & write short descriptions
async function aiSelectProducts(products) {
  const prompt = `
You are an ecommerce expert.
From the list below, pick the best 2 products for affiliate selling in India.
Write a short SEO friendly description for each.

Products:
${products
  .map(
    (p, i) =>
      `${i + 1}. ${p.title}, price ₹${p.price}, rating ${p.rating}`
  )
  .join("\n")}

Return JSON like:
[
  {
    "title": "",
    "description": ""
  }
]
`;

  const res = await openai.chat.completions.create({
    model: "gpt-4.1-mini",
    messages: [{ role: "user", content: prompt }],
  });

  return JSON.parse(res.choices[0].message.content);
}

// 👉 Build affiliate link
function buildAffiliateLink(asin) {
  return `https://www.amazon.in/dp/${asin}/?tag=${AMAZON_TAG}`;
}

async function main() {
  console.log("🤖 AI Affiliate Hunter started...\n");

  const trending = await fetchTrendingProducts();
  const aiPicks = await aiSelectProducts(trending);

  const finalProducts = aiPicks.map((p) => {
    const original = trending.find((t) =>
      p.title.includes(t.title.split(" ")[0])
    );
    return {
      title: p.title,
      description: p.description,
      price: original?.price || "",
      rating: original?.rating || "",
      image: original?.image || "",
      link: buildAffiliateLink(original?.asin || ""),
    };
  });

  console.log("🔥 AI Suggested Products:\n");
  finalProducts.forEach((p, i) => {
    console.log(`${i + 1}. ${p.title}`);
    console.log(`   👉 ${p.link}\n`);
  });

  // 🟡 Approve mode
  const readline = await import("readline");
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  rl.question("Approve these products to save? (y/n): ", (ans) => {
    if (ans.toLowerCase() === "y") {
      const path = "./ai/affiliate-products.json";
      fs.writeFileSync(path, JSON.stringify(finalProducts, null, 2));
      console.log("\n✅ Saved to ai/affiliate-products.json");
    } else {
      console.log("\n❌ Not saved.");
    }
    rl.close();
  });
}

main().catch(console.error);
