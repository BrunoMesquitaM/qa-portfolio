const { test, expect } = require('@playwright/test');

test.describe('2 - Formularios Simples', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://playground-for-qa.vercel.app/playground');
  });

  test('deve preencher e enviar formulario', async ({ page }) => {
    await page.locator('[data-testid="section-formularios-simples"]').evaluate(el => el.scrollIntoView({ behavior: 'instant', block: 'center' }));
    await page.waitForTimeout(500);
    await page.locator('[data-testid="input-name"]').fill('Joao Silva');
    await page.locator('[data-testid="input-email"]').fill('joao@exemplo.com');
    await page.locator('[data-testid="input-password"]').fill('Senha@123');
    await page.locator('[data-testid="input-confirm-password"]').fill('Senha@123');
    await page.locator('[data-testid="checkbox-terms"]').check();
    await page.locator('[data-testid="submit-button"]').click();
    await page.waitForTimeout(1000);
    await expect(page.locator('[data-testid="text-output"]')).toBeAttached();
  });

  test('deve limpar formulario', async ({ page }) => {
    await page.locator('[data-testid="section-formularios-simples"]').evaluate(el => el.scrollIntoView({ behavior: 'instant', block: 'center' }));
    await page.waitForTimeout(500);
    await page.locator('[data-testid="input-name"]').fill('Teste');
    await page.locator('[data-testid="clear-button"]').click();
    await page.waitForTimeout(500);
    await expect(page.locator('[data-testid="input-name"]')).toHaveValue('');
  });
});
