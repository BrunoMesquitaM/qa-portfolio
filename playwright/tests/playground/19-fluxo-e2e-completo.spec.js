const { test, expect } = require('@playwright/test');

test.describe('19 - Fluxo E2E Completo - Formulários', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://playground-for-qa.vercel.app/playground');
  });

  test('deve preencher cadastro no fluxo E2E', async ({ page }) => {
    await page.locator('[data-testid="section-e2e"]').evaluate(el => el.scrollIntoView({ behavior: 'instant', block: 'center' }));
    await page.waitForTimeout(500);
    await page.locator('[data-testid="step-register"]').click();
    await page.locator('[data-testid="e2e-register-name"]').fill('Usuário Teste');
    await page.locator('[data-testid="e2e-register-email"]').fill('usuario@teste.com');
    await page.locator('[data-testid="e2e-register-password"]').fill('Senha@123');
    await page.locator('[data-testid="e2e-register-confirm"]').fill('Senha@123');
    await page.locator('[data-testid="e2e-register-terms"]').check();
    await page.locator('[data-testid="e2e-register-submit"]').click();
    await page.waitForTimeout(1000);
    await expect(page.locator('[data-testid="current-step"]')).toBeVisible();
  });

  test('deve preencher login no fluxo E2E', async ({ page }) => {
    await page.locator('[data-testid="section-e2e"]').evaluate(el => el.scrollIntoView({ behavior: 'instant', block: 'center' }));
    await page.waitForTimeout(500);
    await page.locator('[data-testid="step-register"]').click();
    await page.locator('[data-testid="e2e-register-name"]').fill('Usuário Teste');
    await page.locator('[data-testid="e2e-register-email"]').fill('usuario@teste.com');
    await page.locator('[data-testid="e2e-register-password"]').fill('Senha@123');
    await page.locator('[data-testid="e2e-register-confirm"]').fill('Senha@123');
    await page.locator('[data-testid="e2e-register-terms"]').check();
    await page.locator('[data-testid="e2e-register-submit"]').click();
    await page.waitForTimeout(1000);
    await page.locator('[data-testid="login-email"]').fill('usuario@teste.com');
    await page.locator('[data-testid="login-password"]').fill('Senha@123');
    await page.locator('[data-testid="login-button"]').click();
    await page.waitForTimeout(1000);
    await expect(page.locator('[data-testid="current-step"]')).toBeVisible();
  });

  test('deve resetar fluxo E2E', async ({ page }) => {
    await page.locator('[data-testid="section-e2e"]').evaluate(el => el.scrollIntoView({ behavior: 'instant', block: 'center' }));
    await page.waitForTimeout(500);
    await page.locator('[data-testid="reset-e2e"]').click();
    await page.waitForTimeout(500);
    await expect(page.locator('[data-testid="current-step"]')).toBeVisible();
  });
});
