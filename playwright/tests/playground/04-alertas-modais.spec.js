const { test, expect } = require('@playwright/test');

test.describe('4 - Alertas e Modais', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://playground-for-qa.vercel.app/playground');
  });

  test('deve clicar no alert', async ({ page }) => {
    await page.locator('[data-testid="section-alertas-modais"]').evaluate(el => el.scrollIntoView({ behavior: 'instant', block: 'center' }));
    await page.waitForTimeout(500);
    await page.locator('[data-testid="button-alert"]').click();
    await expect(page.locator('[data-testid="button-alert"]')).toBeVisible();
  });

  test('deve clicar no confirm', async ({ page }) => {
    await page.locator('[data-testid="section-alertas-modais"]').evaluate(el => el.scrollIntoView({ behavior: 'instant', block: 'center' }));
    await page.waitForTimeout(500);
    await page.locator('[data-testid="button-confirm"]').click();
    await expect(page.locator('[data-testid="button-confirm"]')).toBeVisible();
  });

  test('deve abrir modal', async ({ page }) => {
    await page.locator('[data-testid="section-alertas-modais"]').evaluate(el => el.scrollIntoView({ behavior: 'instant', block: 'center' }));
    await page.waitForTimeout(500);
    await page.locator('[data-testid="button-modal"]').click();
    await expect(page.locator('[data-testid="button-modal"]')).toBeVisible();
  });
});
