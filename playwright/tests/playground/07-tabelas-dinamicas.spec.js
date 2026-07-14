const { test, expect } = require('@playwright/test');

test.describe('7 - Tabelas Dinâmicas', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://playground-for-qa.vercel.app/playground');
  });

  test('deve interagir com tabela', async ({ page }) => {
    await page.locator('[data-testid="section-tabelas-dinamicas"]').evaluate(el => el.scrollIntoView({ behavior: 'instant', block: 'center' }));
    await page.waitForTimeout(500);
    await page.locator('[data-testid="table-search"]').fill('João');
    await page.waitForTimeout(500);
    await expect(page.locator('[data-testid="cell-name-1"]')).toBeVisible();
    await page.locator('[data-testid="edit-1"]').click();
    await expect(page.locator('[data-testid="edit-1"]')).toBeVisible();
  });
});
