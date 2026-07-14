const { test, expect } = require('@playwright/test');

test.describe('22 - Internacionalização (i18n) - Formulários', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://playground-for-qa.vercel.app/playground');
  });

  test('deve preencher campo de notificações', async ({ page }) => {
    await page.locator('[data-testid="section-i18n"]').evaluate(el => el.scrollIntoView({ behavior: 'instant', block: 'center' }));
    await page.waitForTimeout(500);
    await page.locator('[data-testid="notifications-input"]').fill('5');
    await page.waitForTimeout(500);
    await expect(page.locator('[data-testid="pluralized-notifications"]')).toBeVisible();
  });

  test('deve preencher valor monetário', async ({ page }) => {
    await page.locator('[data-testid="section-i18n"]').evaluate(el => el.scrollIntoView({ behavior: 'instant', block: 'center' }));
    await page.waitForTimeout(500);
    await page.locator('[data-testid="amount-input"]').fill('5678,90');
    await expect(page.locator('[data-testid="amount-parsed"]')).toBeVisible();
  });

  test('deve alterar locale e preencher dados', async ({ page }) => {
    await page.locator('[data-testid="section-i18n"]').evaluate(el => el.scrollIntoView({ behavior: 'instant', block: 'center' }));
    await page.waitForTimeout(500);
    await page.locator('[data-testid="toggle-locale"]').click();
    await page.waitForTimeout(500);
    await expect(page.locator('[data-testid="current-locale"]')).toBeVisible();
  });
});
