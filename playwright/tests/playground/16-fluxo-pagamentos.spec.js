const { test, expect } = require('@playwright/test');

test.describe('16 - Fluxo de Pagamentos - Formulário', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://playground-for-qa.vercel.app/playground');
  });

  test('deve preencher dados do cartão', async ({ page }) => {
    await page.locator('[data-testid="section-pagamentos"]').evaluate(el => el.scrollIntoView({ behavior: 'instant', block: 'center' }));
    await page.waitForTimeout(500);
    await page.locator('[data-testid="payment-credit"]').click();
    await page.locator('[data-testid="card-number"]').fill('4242424242424242');
    await page.locator('[data-testid="card-expiry"]').fill('12/28');
    await page.locator('[data-testid="card-cvv"]').fill('123');
    await page.locator('[data-testid="installments-select"]').click();
    await page.getByText('3x de R$ 333.33').click();
    await expect(page.locator('[data-testid="installments-select"]')).toContainText('3x');
  });

  test('deve aplicar cupom', async ({ page }) => {
    await page.locator('[data-testid="section-pagamentos"]').evaluate(el => el.scrollIntoView({ behavior: 'instant', block: 'center' }));
    await page.waitForTimeout(500);
    await page.locator('[data-testid="payment-credit"]').click();
    await page.locator('[data-testid="coupon-input"]').fill('DESCONTO10');
    await page.locator('[data-testid="apply-coupon"]').click();
    await expect(page.locator('[data-testid="final-total"]')).toBeVisible();
  });

  test('deve realizar pagamento', async ({ page }) => {
    await page.locator('[data-testid="section-pagamentos"]').evaluate(el => el.scrollIntoView({ behavior: 'instant', block: 'center' }));
    await page.waitForTimeout(500);
    await page.locator('[data-testid="payment-credit"]').click();
    await page.locator('[data-testid="card-number"]').fill('4242424242424242');
    await page.locator('[data-testid="card-expiry"]').fill('12/28');
    await page.locator('[data-testid="card-cvv"]').fill('123');
    await page.locator('[data-testid="pay-button"]').click();
    await page.waitForTimeout(1000);
    await expect(page.locator('[data-testid="final-total"]')).toBeVisible();
  });
});
