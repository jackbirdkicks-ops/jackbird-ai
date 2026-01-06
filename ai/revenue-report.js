import fs from "fs";
import path from "path";

const CLICKS_PATH = path.resolve("./ai/clicks.json");
const REPORT_PATH = path.resolve("./ai/revenue-report.txt");

function load(p, def){
  if (!fs.existsSync(p)) return def;
  return JSON.parse(fs.readFileSync(p, "utf-8"));
}

function main(){
  const clicks = load(CLICKS_PATH, {});
  const lines = [`DATE: ${new Date().toISOString()}`, "CLICKS:"];

  let total = 0;
  for (const k of Object.keys(clicks)){
    total += clicks[k];
    lines.push(`- ${k}: ${clicks[k]}`);
  }
  lines.push(`TOTAL CLICKS: ${total}`);

  fs.writeFileSync(REPORT_PATH, lines.join("\n"));
  console.log("💰 Revenue report generated");
}

main();
