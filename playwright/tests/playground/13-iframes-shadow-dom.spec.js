const { test, expect } = require('@playwright/test');

test.describe('13 - Iframes & Shadow DOM', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://playground-for-qa.vercel.app/playground');
  });

  test('deve navegar entre contextos', async ({ page }) => {
    await page.locator('[data-testid="section-iframes"]').evaluate(el => el.scrollIntoView({ behavior: 'instant', block: 'center' }));
    await page.waitForTimeout(500);
    await page.getByText('Alternar para Iframe 1').click();
    await page.waitForTimeout(500);
    await expect(page.locator('[data-testid="current-context"]')).toBeVisible();

    await page.getByText('Alternar para Iframe 2').click();
    await page.waitForTimeout(500);
    await expect(page.locator('[data-testid="current-context"]')).toBeVisible();

    await page.getByText('Alternar para Shadow DOM').click();
    await page.waitForTimeout(500);
    await expect(page.locator('[data-testid="current-context"]')).toBeVisible();

    await page.getByText('Retornar ao Contexto Principal').click();
    await page.waitForTimeout(500);
    await expect(page.locator('[data-testid="current-context"]')).toBeVisible();
  });
});
