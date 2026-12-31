import { chromium } from "playwright";
import assert from "node:assert/strict";

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
try {
  await page.goto("http://127.0.0.1:4173/", { waitUntil: "networkidle" });
  assert.equal(await page.title(), "Multiple-Testing Sharpe Diagnostic | Eleanor Ridge");
  const se = Math.sqrt((1 + 0.5 * 2.5 * 2.5) / 500);
  const penalty = se * Math.sqrt(2 * Math.log(200));
  assert.equal(await page.locator("#result").innerText(), (2.5 - penalty).toFixed(3));
  assert.equal(await page.locator("#penalty").innerText(), "Approximate trial penalty: " + penalty.toFixed(3) + " Sharpe points");

  await page.locator("#b").fill("1");
  assert.equal(await page.locator("#result").innerText(), "2.500");
  assert.equal(await page.locator("#penalty").innerText(), "Approximate trial penalty: 0.000 Sharpe points");

  await page.locator("#d").fill("1");
  assert.equal(await page.locator("#result").innerText(), "Check inputs");
  await page.locator("#d").fill("500");
  await page.locator("#a").fill("-0.5");
  assert.match(await page.locator("#result").innerText(), /^-\d+\.\d{3}$/);
  await page.setViewportSize({ width: 390, height: 844 });
  assert.ok(await page.locator("#result").isVisible());
  console.log("Sharpe diagnostic smoke test passed: formula, single-trial edge case, invalid observations, negative Sharpe, and mobile visibility.");
} finally {
  await browser.close();
}
