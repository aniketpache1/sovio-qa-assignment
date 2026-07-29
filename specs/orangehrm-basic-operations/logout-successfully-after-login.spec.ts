import { test, expect } from '@playwright/test';

test('Logout successfully after login', async ({ page }) => {
  await page.goto('/auth/login');
  await page.waitForLoadState('domcontentloaded');

  await page.locator('input[name="username"]').fill('Admin');
  await page.locator('input[name="password"]').fill('admin123');
  await page.locator('button[type="submit"]').click();

  await expect(page).toHaveURL(/dashboard/);
  await page.locator('.oxd-userdropdown').click();
  await page.locator('a', { hasText: 'Logout' }).click();

  await expect(page).toHaveURL(/auth\/login/);
});
