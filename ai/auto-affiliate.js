import fs from "fs";
import path from "path";
import "dotenv/config";
import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

const AMAZON_TAG = process.env.AMAZON_TAG || "jackbird10-21";
const PUBLIC_PATH = path.resolve("./public/affiliate-products.json");
const LOG_PATH = path.resolve("./ai/ai.log");
const MASTER_PATH = path.resolve("./ai/amazon-master.json");

function log(msg) {
  const line = `[${new Date().toISOString()}] ${msg}\n`;
  fs.appendFileSync(LOG_PATH, line);
  console.log(msg);
}

function buildLink(asin) {
  return `https://www.amazon.in/dp/${asin}/?tag=${AMAZON_TAG}`;
}

function pickRandomUnique(arr, n) {
  const shuffled = [...arr].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, Math.min(n, arr.length));
}

async function aiDescribe(list) {
  const prompt = `
You are an ecommerce copywriter for Indian shoppers.
Write short catchy descriptions (1–2 lines).

Return JSON:
[
 { "description": "..." }
]

Products:
${list.map((p, i) => `${i + 1}. ${p.title}`).join("\n")}
`;

  const res = await openai.chat.completions.create({
    model: "gpt-4.1-mini",
    messages: [{ role: "user", content: prompt }],
  });

  return JSON.parse(res.choices[0].message.content);
}

async function main() {
  log("🤖 Phase 2A run started (curated Amazon trending)");

  const master = JSON.parse(fs.readFileSync(MASTER_PATH, "utf-8"));

  const DAILY_TARGET = 30; // yahan control hai
  const picked = pickRandomUnique(master, DAILY_TARGET);

  const aiText = await aiDescribe(picked);

  const final = picked.map((p, i) => ({
    source: "amazon",
    category: p.category,
    title: p.title,
    description: aiText[i]?.description || p.title,
    price: p.price,
    rating: p.rating,
    image: p.image,
    link: buildLink(p.asin),
  }));

  fs.writeFileSync(PUBLIC_PATH, JSON.stringify(final, null, 2));
  log(`✅ Saved ${final.length} curated products`);
  log("🏁 Run completed\n");
}

main().catch((err) => {
  log("❌ Error: " + err.message);
});
