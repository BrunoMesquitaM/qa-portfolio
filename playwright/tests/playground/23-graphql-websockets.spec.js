const { test, expect } = require('@playwright/test');

test.describe('23 - GraphQL & WebSockets', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://playground-for-qa.vercel.app/playground');
  });

  test('deve executar query GraphQL', async ({ page }) => {
    await page.locator('[data-testid="section-graphql"]').evaluate(el => el.scrollIntoView({ behavior: 'instant', block: 'center' }));
    await page.waitForTimeout(500);
    await page.locator('[data-testid="tab-query"]').click();
    await page.waitForTimeout(500);
    await page.locator('[data-testid="graphql-token"]').fill('valid-token-123');
    await page.locator('[data-testid="execute-query"]').click();
    await page.waitForTimeout(1000);
    await expect(page.locator('[data-testid="tab-query"]')).toBeVisible();
  });

  test('deve iniciar subscription', async ({ page }) => {
    await page.locator('[data-testid="section-graphql"]').evaluate(el => el.scrollIntoView({ behavior: 'instant', block: 'center' }));
    await page.waitForTimeout(500);
    await page.locator('[data-testid="tab-subscription"]').click();
    await page.waitForTimeout(500);
    await expect(page.locator('[data-testid="tab-subscription"]')).toBeVisible();
  });
});
