const { test, expect } = require('@playwright/test');

test.describe('12 - Drag & Drop Avançado', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://playground-for-qa.vercel.app/playground');
  });

  test('deve mover tarefas entre colunas', async ({ page }) => {
    await page.locator('[data-testid="section-drag-drop"]').evaluate(el => el.scrollIntoView({ behavior: 'instant', block: 'center' }));
    await page.waitForTimeout(500);
    await page.locator('[data-testid="kanban-item-1"]').dragTo(page.locator('[data-testid="kanban-column-todo"]'));
    await page.waitForTimeout(500);
    await expect(page.locator('[data-testid="kanban-column-todo"]')).toBeVisible();
  });

  test('deve resetar board', async ({ page }) => {
    await page.locator('[data-testid="section-drag-drop"]').evaluate(el => el.scrollIntoView({ behavior: 'instant', block: 'center' }));
    await page.waitForTimeout(500);
    await page.locator('[data-testid="reset-board"]').click();
    await page.waitForTimeout(500);
    await expect(page.locator('[data-testid="kanban-column-backlog"]')).toBeVisible();
  });
});
