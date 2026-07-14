const { test, expect } = require('@playwright/test');

test.describe('14 - API REST - Formulário de Criação', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://playground-for-qa.vercel.app/playground');
  });

  test('deve preencher formulário e criar usuário', async ({ page }) => {
    await page.locator('[data-testid="section-api-rest"]').evaluate(el => el.scrollIntoView({ behavior: 'instant', block: 'center' }));
    await page.waitForTimeout(500);
    await page.locator('[data-testid="new-user-name"]').fill('Novo Usuário');
    await page.locator('[data-testid="new-user-email"]').fill('novo@teste.com');
    await page.locator('[data-testid="create-user"]').click();
    await page.waitForTimeout(1000);
    await expect(page.locator('[data-testid="http-status"]')).toBeVisible();
  });

  test('deve buscar usuários', async ({ page }) => {
    await page.locator('[data-testid="section-api-rest"]').evaluate(el => el.scrollIntoView({ behavior: 'instant', block: 'center' }));
    await page.waitForTimeout(500);
    await page.locator('[data-testid="fetch-users"]').click();
    await page.waitForTimeout(1000);
    await expect(page.locator('[data-testid="http-status"]')).toBeVisible();
  });

  test('deve testar paginação', async ({ page }) => {
    await page.locator('[data-testid="section-api-rest"]').evaluate(el => el.scrollIntoView({ behavior: 'instant', block: 'center' }));
    await page.waitForTimeout(500);
    await page.locator('[data-testid="next-page"]').click({ force: true });
    await page.waitForTimeout(500);
    await expect(page.locator('[data-testid="prev-page"]')).toBeVisible();
  });
});
