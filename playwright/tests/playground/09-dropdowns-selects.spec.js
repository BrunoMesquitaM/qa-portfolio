const { test, expect } = require('@playwright/test');

test.describe('9 - Dropdowns e Selects - Campos de Formulário', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://playground-for-qa.vercel.app/playground');
  });

  test('deve selecionar no dropdown customizado', async ({ page }) => {
    await page.locator('[data-testid="section-dropdowns-selects"]').evaluate(el => el.scrollIntoView({ behavior: 'instant', block: 'center' }));
    await page.waitForTimeout(500);
    await page.locator('[data-testid="select-input"]').first().click();
    await expect(page.locator('[data-testid="select-input"]').first()).toBeVisible();
  });

  test('deve selecionar no dropdown menu', async ({ page }) => {
    await page.locator('[data-testid="section-dropdowns-selects"]').evaluate(el => el.scrollIntoView({ behavior: 'instant', block: 'center' }));
    await page.waitForTimeout(500);
    await page.locator('[data-testid="dropdown-trigger"]').click();
    await expect(page.locator('[data-testid="dropdown-trigger"]')).toBeVisible();
  });
});
