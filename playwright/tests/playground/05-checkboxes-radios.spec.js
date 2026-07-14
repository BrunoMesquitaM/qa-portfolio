const { test, expect } = require('@playwright/test');

test.describe('5 - Checkboxes & Radios', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://playground-for-qa.vercel.app/playground');
  });

  test('deve selecionar checkboxes', async ({ page }) => {
    await page.locator('[data-testid="section-checkboxes-radios"]').evaluate(el => el.scrollIntoView({ behavior: 'instant', block: 'center' }));
    await page.waitForTimeout(500);
    await page.locator('[data-testid="checkbox-select-all"]').click();
    await expect(page.locator('[data-testid="checkbox-count"]')).toBeVisible();
  });

  test('deve selecionar radio', async ({ page }) => {
    await page.locator('[data-testid="section-checkboxes-radios"]').evaluate(el => el.scrollIntoView({ behavior: 'instant', block: 'center' }));
    await page.waitForTimeout(500);
    await page.locator('[data-testid="radio-radio1"]').check();
    await expect(page.locator('[data-testid="radio-radio1"]')).toBeChecked();
  });
});
