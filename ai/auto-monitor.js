import { execSync } from "child_process";
import fs from "fs";
import path from "path";

const PRODUCTS = path.resolve("./public/affiliate-products.json");
const REPORT = path.resolve("./ai/daily-report.json");
const LOG = path.resolve("./ai/auto-monitor.log");

function log(msg){
  const line = `[${new Date().toISOString()}] ${msg}\n`;
  fs.appendFileSync(LOG, line);
  console.log(msg);
}

function run(cmd){
  log(`▶ Running: ${cmd}`);
  execSync(cmd, { stdio: "inherit" });
}

function safeRead(p){
  try {
    return JSON.parse(fs.readFileSync(p, "utf-8"));
  } catch {
    return null;
  }
}

function main(){
  log("🤖 AUTO-MONITOR STARTED");

  const products = safeRead(PRODUCTS);
  const report = safeRead(REPORT);

  if (!products) {
    log("❌ Products file broken → restoring");
    run("node ai/auto-heal.js");
    return;
  }

  if (!report || report.status !== "HEALTHY") {
    log("⚠ Site not healthy → healing");
    run("node ai/auto-affiliate.js");
    run("node ai/auto-heal.js");
    run("node ai/conversion-booster.js");
    run("node ai/daily-report.js");
  } else {
    log("✅ Site healthy");
  }

  log("🏁 AUTO-MONITOR FINISHED");
}

main();
