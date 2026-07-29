import { test, expect } from '@playwright/test';

test('Reject invalid credentials', async ({ page }) => {
  await page.goto('/auth/login');
  await page.waitForLoadState('domcontentloaded');

  await page.locator('input[name="username"]').fill('wrong');
  await page.locator('input[name="password"]').fill('wrong');
  await page.locator('button[type="submit"]').click();

  await expect(page.locator('.oxd-alert-content-text')).toContainText(/invalid credentials/i);
  await expect(page).toHaveURL(/auth\/login/);
});
