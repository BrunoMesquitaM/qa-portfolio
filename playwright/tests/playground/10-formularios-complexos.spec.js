const { test, expect } = require('@playwright/test');

test.describe('10 - Formulários Complexos - Campos de Formulário', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://playground-for-qa.vercel.app/playground');
  });

  test('deve preencher com máscara e campo dependente', async ({ page }) => {
    await page.locator('[data-testid="section-formularios-complexos"]').evaluate(el => el.scrollIntoView({ behavior: 'instant', block: 'center' }));
    await page.waitForTimeout(500);
    await page.locator('[data-testid="input-phone"]').fill('11999998888');
    await expect(page.locator('[data-testid="input-phone"]')).toHaveValue('(11) 99999-8888');

    await page.locator('[data-testid="toggle-dependent"]').click();
    await page.waitForTimeout(500);
    await expect(page.locator('[data-testid="input-number"]')).toBeVisible();
    await page.locator('[data-testid="input-number"]').fill('12345');
    await expect(page.locator('[data-testid="input-number"]')).toHaveValue('12345');

    await page.locator('[data-testid="submit-complex-form"]').click();
    await page.waitForTimeout(1000);
    await expect(page.locator('[data-testid="text-output"]')).toBeAttached();
  });
});
