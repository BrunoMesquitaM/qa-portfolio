const { test, expect } = require('@playwright/test');

test.describe('17 - Multi-Window & Tabs - Formulários', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://playground-for-qa.vercel.app/playground');
  });

  test('deve preencher e salvar dados compartilhados', async ({ page }) => {
    await page.locator('[data-testid="section-multiplas-janelas"]').evaluate(el => el.scrollIntoView({ behavior: 'instant', block: 'center' }));
    await page.waitForTimeout(500);
    await page.locator('[data-testid="shared-data-input"]').fill('Dados Sync Test');
    await page.locator('[data-testid="update-storage"]').click();
    await expect(page.locator('[data-testid="shared-data-input"]')).toHaveValue('Dados Sync Test');
  });

  test('deve preencher e enviar mensagem', async ({ page }) => {
    await page.locator('[data-testid="section-multiplas-janelas"]').evaluate(el => el.scrollIntoView({ behavior: 'instant', block: 'center' }));
    await page.waitForTimeout(500);
    await page.locator('[data-testid="broadcast-input"]').fill('Hello World');
    await page.locator('[data-testid="broadcast-button"]').click();
    await expect(page.locator('[data-testid="message-log"]')).toContainText('Hello World');
  });

  test('deve limpar log de mensagens', async ({ page }) => {
    await page.locator('[data-testid="section-multiplas-janelas"]').evaluate(el => el.scrollIntoView({ behavior: 'instant', block: 'center' }));
    await page.waitForTimeout(500);
    await page.locator('[data-testid="clear-log"]').click();
    await expect(page.locator('[data-testid="message-log"]')).toContainText('Nenhum evento');
  });
});
