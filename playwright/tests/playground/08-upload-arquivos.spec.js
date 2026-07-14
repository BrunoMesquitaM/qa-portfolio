const { test, expect } = require('@playwright/test');

test.describe('8 - Upload de Arquivos', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://playground-for-qa.vercel.app/playground');
  });

  test('deve fazer upload de arquivo', async ({ page }) => {
    await page.locator('[data-testid="section-upload-arquivos"]').evaluate(el => el.scrollIntoView({ behavior: 'instant', block: 'center' }));
    await page.waitForTimeout(1000);
    await page.locator('[data-testid="file-input"]').setInputFiles('tests/playground/08-upload-arquivos.spec.js');
    await page.waitForTimeout(2000);
    await expect(page.locator('[data-testid="dropzone"]')).toBeVisible();
  });
});
