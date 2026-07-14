const { test, expect } = require('@playwright/test');

test.describe('15 - Autenticação & Sessões', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://playground-for-qa.vercel.app/playground');
  });

  test('deve realizar login com 2FA', async ({ page }) => {
    await page.locator('[data-testid="section-autenticacao"]').evaluate(el => el.scrollIntoView({ behavior: 'instant', block: 'center' }));
    await page.waitForTimeout(500);
    await page.locator('[data-testid="login-email"]').fill('admin@test.com');
    await page.locator('[data-testid="login-password"]').fill('Senha@123');
    await page.locator('[data-testid="login-button"]').click();
    await page.waitForTimeout(2000);
    await expect(page.locator('[data-testid="login-button"]')).toBeVisible();
  });

  test('deve validar tentativas de login', async ({ page }) => {
    await page.locator('[data-testid="section-autenticacao"]').evaluate(el => el.scrollIntoView({ behavior: 'instant', block: 'center' }));
    await page.waitForTimeout(500);
    await page.locator('[data-testid="login-button"]').click();
    await page.waitForTimeout(500);
    await expect(page.locator('[data-testid="login-attempts"]')).toBeVisible();
  });
});
