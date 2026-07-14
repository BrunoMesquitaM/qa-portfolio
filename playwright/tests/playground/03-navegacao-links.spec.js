const { test, expect } = require('@playwright/test');

test.describe('3 - Navegacao e Links', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://playground-for-qa.vercel.app/playground');
  });

  test('deve navegar entre paginas', async ({ page }) => {
    await page.locator('[data-testid="section-navegacao-links"]').evaluate(el => el.scrollIntoView({ behavior: 'instant', block: 'center' }));
    await page.waitForTimeout(500);
    await page.locator('[data-testid="link-about"]').click();
    await expect(page.locator('[data-testid="current-page"]').first()).toContainText('Sobre');
    await page.locator('[data-testid="link-contact"]').click();
    await expect(page.locator('[data-testid="current-page"]').first()).toContainText('Contato');
    await page.locator('[data-testid="button-back"]').click();
    await expect(page.locator('[data-testid="current-page"]').first()).toContainText('Sobre');
    await page.locator('[data-testid="button-forward"]').click();
    await expect(page.locator('[data-testid="current-page"]').first()).toContainText('Contato');
  });
});
