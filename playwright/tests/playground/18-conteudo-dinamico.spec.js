const { test, expect } = require('@playwright/test');

test.describe('18 - Conteúdo Dinâmico', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://playground-for-qa.vercel.app/playground');
  });

  test('deve carregar itens e receber atualizações', async ({ page }) => {
    await page.locator('[data-testid="section-conteudo-dinamico"]').evaluate(el => el.scrollIntoView({ behavior: 'instant', block: 'center' }));
    await page.waitForTimeout(500);
    await page.locator('[data-testid="load-more-manual"]').click();
    await page.waitForTimeout(500);
    await expect(page.locator('[data-testid="items-count"]')).toBeVisible();
    await page.waitForTimeout(3000);
    await expect(page.locator('[data-testid="updates-count"]')).toBeVisible();
  });
});
