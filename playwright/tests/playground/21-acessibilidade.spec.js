const { test, expect } = require('@playwright/test');

test.describe('21 - Acessibilidade (A11y)', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://playground-for-qa.vercel.app/playground');
  });

  test('deve navegar via teclado e usar ARIA', async ({ page }) => {
    await page.locator('[data-testid="section-acessibilidade"]').evaluate(el => el.scrollIntoView({ behavior: 'instant', block: 'center' }));
    await page.waitForTimeout(500);
    await page.locator('[data-testid="aria-button-1"]').focus();
    await page.locator('[data-testid="aria-button-1"]').click();
    await page.waitForTimeout(500);
    await expect(page.locator('[data-testid="aria-live-region"]')).toBeVisible();
    await page.locator('[data-testid="accessible-input"]').focus();
    await page.locator('[data-testid="focusable-div"]').focus();
    await page.keyboard.press('Enter');
    await page.waitForTimeout(500);
    await expect(page.locator('[data-testid="focusable-div"]')).toBeVisible();
  });
});
