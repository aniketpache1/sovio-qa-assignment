import { test, expect } from '@playwright/test';

test('Validate empty login form', async ({ page }) => {
  await page.goto('/auth/login');
  await page.waitForLoadState('domcontentloaded');

  await page.locator('button[type="submit"]').click();

  await expect(page.locator('.oxd-input-group')).toContainText(/required/i);
  await expect(page).toHaveURL(/auth\/login/);
});
