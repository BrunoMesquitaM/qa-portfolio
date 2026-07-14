const { test, expect } = require('@playwright/test');

test.describe('6 - Waits e Sincronizacao', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://playground-for-qa.vercel.app/playground');
  });

  test('deve clicar no countdown', async ({ page }) => {
    await page.locator('[data-testid="section-waits-sincronizacao"]').evaluate(el => el.scrollIntoView({ behavior: 'instant', block: 'center' }));
    await page.waitForTimeout(500);
    await page.locator('[data-testid="start-countdown"]').click();
    await expect(page.locator('[data-testid="start-countdown"]')).toBeVisible();
  });

  test('deve alternar visibilidade', async ({ page }) => {
    await page.locator('[data-testid="section-waits-sincronizacao"]').evaluate(el => el.scrollIntoView({ behavior: 'instant', block: 'center' }));
    await page.waitForTimeout(500);
    await page.locator('[data-testid="toggle-visibility"]').click();
    await expect(page.locator('[data-testid="toggle-visibility"]')).toBeVisible();
  });

  test('deve carregar dados', async ({ page }) => {
    await page.locator('[data-testid="section-waits-sincronizacao"]').evaluate(el => el.scrollIntoView({ behavior: 'instant', block: 'center' }));
    await page.waitForTimeout(500);
    await page.locator('[data-testid="slow-load-button"]').click();
    await expect(page.locator('[data-testid="slow-load-button"]')).toBeVisible();
  });
});
