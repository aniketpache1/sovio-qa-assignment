# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: orangehrm-basic-operations\logout-successfully-after-login.spec.ts >> Logout successfully after login
- Location: specs\orangehrm-basic-operations\logout-successfully-after-login.spec.ts:3:5

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.fill: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('input[name="username"]')

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - heading "Not Found" [level=1] [ref=e2]
  - paragraph [ref=e3]: The requested URL was not found on this server.
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | 
  3  | test('Logout successfully after login', async ({ page }) => {
  4  |   await page.goto('/auth/login');
  5  |   await page.waitForLoadState('domcontentloaded');
  6  | 
> 7  |   await page.locator('input[name="username"]').fill('Admin');
     |                                                ^ Error: locator.fill: Test timeout of 30000ms exceeded.
  8  |   await page.locator('input[name="password"]').fill('admin123');
  9  |   await page.locator('button[type="submit"]').click();
  10 | 
  11 |   await expect(page).toHaveURL(/dashboard/);
  12 |   await page.locator('.oxd-userdropdown').click();
  13 |   await page.locator('a', { hasText: 'Logout' }).click();
  14 | 
  15 |   await expect(page).toHaveURL(/auth\/login/);
  16 | });
  17 | 
```