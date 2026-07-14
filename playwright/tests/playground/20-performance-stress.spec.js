const { test, expect } = require('@playwright/test');

test.describe('20 - Performance & Stress - Formulário', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://playground-for-qa.vercel.app/playground');
  });

  test('deve ajustar configurações de concorrência', async ({ page }) => {
    await page.locator('[data-testid="section-performance"]').evaluate(el => el.scrollIntoView({ behavior: 'instant', block: 'center' }));
    await page.waitForTimeout(500);
    await page.locator('[data-testid="concurrency-range"]').fill('15');
    await expect(page.locator('[data-testid="concurrency-value"]')).toBeVisible();
  });

  test('deve ajustar taxa de erro', async ({ page }) => {
    await page.locator('[data-testid="section-performance"]').evaluate(el => el.scrollIntoView({ behavior: 'instant', block: 'center' }));
    await page.waitForTimeout(500);
    await page.locator('[data-testid="error-rate-range"]').fill('30');
    await expect(page.locator('[data-testid="error-rate-value"]')).toBeVisible();
  });

  test('deve ativar throttling e cache', async ({ page }) => {
    await page.locator('[data-testid="section-performance"]').evaluate(el => el.scrollIntoView({ behavior: 'instant', block: 'center' }));
    await page.waitForTimeout(500);
    await page.locator('[data-testid="toggle-throttle"]').click();
    await expect(page.locator('[data-testid="toggle-throttle"]')).toBeVisible();
    await page.locator('[data-testid="toggle-cache"]').click();
    await expect(page.locator('[data-testid="toggle-cache"]')).toBeVisible();
  });
});
