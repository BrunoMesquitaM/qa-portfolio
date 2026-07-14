const { test, expect } = require('@playwright/test');

test.describe('1 - Elementos Basicos', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://playground-for-qa.vercel.app/playground');
  });

  test('deve realizar clique simples', async ({ page }) => {
    await page.locator('[data-testid="section-elementos-basicos"]').evaluate(el => el.scrollIntoView({ behavior: 'instant', block: 'center' }));
    await page.waitForTimeout(500);
    await page.locator('[data-testid="click-button"]').first().click();
    await expect(page.locator('[data-testid="click-button"]').first()).toBeVisible();
  });

  test('deve realizar duplo clique', async ({ page }) => {
    await page.locator('[data-testid="section-elementos-basicos"]').evaluate(el => el.scrollIntoView({ behavior: 'instant', block: 'center' }));
    await page.waitForTimeout(500);
    await page.locator('[data-testid="double-click-button"]').first().dblclick();
    await expect(page.locator('[data-testid="double-click-button"]').first()).toBeVisible();
  });

  test('deve digitar no campo de texto', async ({ page }) => {
    await page.locator('[data-testid="section-elementos-basicos"]').evaluate(el => el.scrollIntoView({ behavior: 'instant', block: 'center' }));
    await page.waitForTimeout(500);
    await page.locator('[data-testid="text-input"]').fill('Teste');
    await expect(page.locator('[data-testid="char-counter"]')).toBeVisible();
    await expect(page.locator('[data-testid="text-output"]')).toBeVisible();
  });

  test('deve selecionar dropdown', async ({ page }) => {
    await page.locator('[data-testid="section-elementos-basicos"]').evaluate(el => el.scrollIntoView({ behavior: 'instant', block: 'center' }));
    await page.waitForTimeout(500);
    await page.locator('[data-testid="select-input"]').first().click();
    await expect(page.locator('[data-testid="select-input"]').first()).toBeVisible();
  });

  test('deve mover slider', async ({ page }) => {
    await page.locator('[data-testid="section-elementos-basicos"]').evaluate(el => el.scrollIntoView({ behavior: 'instant', block: 'center' }));
    await page.waitForTimeout(500);
    await page.locator('[data-testid="range-input"]').fill('75');
    await expect(page.locator('[data-testid="range-input"]')).toBeVisible();
  });

  test('deve alternar switch', async ({ page }) => {
    await page.locator('[data-testid="section-elementos-basicos"]').evaluate(el => el.scrollIntoView({ behavior: 'instant', block: 'center' }));
    await page.waitForTimeout(500);
    await page.locator('[data-testid="toggle-switch"]').first().click();
    await expect(page.locator('[data-testid="toggle-switch"]').first()).toBeVisible();
  });
});
