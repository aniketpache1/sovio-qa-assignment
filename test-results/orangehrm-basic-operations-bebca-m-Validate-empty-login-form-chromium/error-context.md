# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: orangehrm-basic-operations\validate-empty-login-form.spec.ts >> Validate empty login form
- Location: specs\orangehrm-basic-operations\validate-empty-login-form.spec.ts:3:5

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.click: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('button[type="submit"]')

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
  3  | test('Validate empty login form', async ({ page }) => {
  4  |   await page.goto('/auth/login');
  5  |   await page.waitForLoadState('domcontentloaded');
  6  | 
> 7  |   await page.locator('button[type="submit"]').click();
     |                                               ^ Error: locator.click: Test timeout of 30000ms exceeded.
  8  | 
  9  |   await expect(page.locator('.oxd-input-group')).toContainText(/required/i);
  10 |   await expect(page).toHaveURL(/auth\/login/);
  11 | });
  12 | 
```