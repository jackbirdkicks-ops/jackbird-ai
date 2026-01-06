import fs from "fs";
import path from "path";
import "dotenv/config";
import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

const AMAZON_TAG = process.env.AMAZON_TAG || "jackbird10-21";

const MASTER_PATH = path.resolve("./ai/amazon-master.json");
const PUBLIC_PATH = path.resolve("./public/affiliate-products.json");

function buildLink(asin) {
  return `https://www.amazon.in/dp/${asin}/?tag=${AMAZON_TAG}`;
}

export async function searchAndAddProduct(keyword) {
  const master = JSON.parse(fs.readFileSync(MASTER_PATH, "utf-8"));
  const existing = JSON.parse(fs.readFileSync(PUBLIC_PATH, "utf-8"));

  // Already exists?
  const found = existing.find((p) =>
    p.title.toLowerCase().includes(keyword.toLowerCase())
  );
  if (found) return found;

  // Match from master
  const match = master.find((p) =>
    p.title.toLowerCase().includes(keyword.toLowerCase())
  );
  if (!match) return null;

  // AI description
  const prompt = `Write a short ecommerce description for: ${match.title}`;
  const res = await openai.chat.completions.create({
    model: "gpt-4.1-mini",
    messages: [{ role: "user", content: prompt }],
  });

  const product = {
    source: "amazon",
    category: match.category,
    title: match.title,
    description: res.choices[0].message.content,
    price: match.price,
    rating: match.rating,
    image: match.image,
    link: buildLink(match.asin),
  };

  existing.unshift(product);
  fs.writeFileSync(PUBLIC_PATH, JSON.stringify(existing, null, 2));

  return product;
}
