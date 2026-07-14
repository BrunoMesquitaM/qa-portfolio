// 17 - Browser Test (frontend performance with k6 browser)
import { browser } from "k6/browser";
import { check } from "k6";

const BASE_URL = __ENV.BASE_URL || "https://quickpizza.grafana.com";

export const options = {
  scenarios: {
    browser_test: {
      executor: "shared-iterations",
      options: {
        browser: { type: "chromium" },
      },
      vus: 1,
      iterations: 1,
      maxDuration: "30s",
    },
  },
  thresholds: {
    browser_web_vital_fcp: ["p(95)<2500"],
    browser_web_vital_lcp: ["p(95)<4000"],
  },
};

export default async function () {
  const page = await browser.newPage();

  try {
    await page.goto(BASE_URL, { waitUntil: "networkidle" });

    await page.waitForSelector('[data-testid="pizza-button"]');
    await page.locator('[data-testid="pizza-button"]').click();

    await page.waitForSelector('[data-testid="pizza-result"]');

    check(page, {
      "pizza result is visible": async () => {
        return await page.locator('[data-testid="pizza-result"]').isVisible();
      },
    });
  } finally {
    await page.close();
  }
}
