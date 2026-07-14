const { test, expect } = require('@playwright/test');

test.describe('11 - Date & Time Pickers - Campos de Formulário', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://playground-for-qa.vercel.app/playground');
  });

  test('deve preencher data, hora e range', async ({ page }) => {
    await page.locator('[data-testid="section-data-pickers"]').evaluate(el => el.scrollIntoView({ behavior: 'instant', block: 'center' }));
    await page.waitForTimeout(500);

    await page.locator('[data-testid="input-date"]').fill('2026-05-15');
    await expect(page.locator('[data-testid="input-date"]')).toHaveValue('2026-05-15');

    await page.locator('[data-testid="input-time"]').fill('14:45');
    await expect(page.locator('[data-testid="input-time"]')).toHaveValue('14:45');

    await page.locator('[data-testid="input-range-start"]').fill('2026-05-01');
    await expect(page.locator('[data-testid="input-range-start"]')).toHaveValue('2026-05-01');

    await page.locator('[data-testid="input-range-end"]').fill('2026-05-31');
    await expect(page.locator('[data-testid="input-range-end"]')).toHaveValue('2026-05-31');

    await expect(page.locator('[data-testid="input-range-start"]')).toBeVisible();
  });
});
