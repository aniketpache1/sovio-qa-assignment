cd c:\Users\anike\Desktop\files\PlaywrightTestAgents
npx playwright test# OrangeHRM basic operation test plan

## Application Overview

Basic functional test plan for the OrangeHRM demo application covering authentication, validation, dashboard access, and logout.

## Test Scenarios

### 1. OrangeHRM basic operations

**Seed:** `seed.spec.ts`

#### 1.1. Login with valid credentials

**File:** `specs/orangehrm-basic-operations/login-with-valid-credentials.spec.ts`

**Steps:**
  1. Open the OrangeHRM login page at https://opensource-demo.orangehrmlive.com/web/index.php/auth/login.
    - expect: The login page is displayed with username and password fields and a login button.
  2. Enter a valid username, such as Admin, and a valid password, such as admin123.
    - expect: The credentials are entered into the respective fields.
  3. Click the Login button.
    - expect: The user is redirected to the dashboard.
    - expect: The page shows the OrangeHRM dashboard and the user menu.

#### 1.2. Reject invalid credentials

**File:** `specs/orangehrm-basic-operations/reject-invalid-credentials.spec.ts`

**Steps:**
  1. Open the OrangeHRM login page.
    - expect: The login page is displayed.
  2. Enter an invalid username and password combination.
    - expect: The credentials are entered into the fields.
  3. Click the Login button.
    - expect: A login error message is displayed.
    - expect: The user remains on the login page.

#### 1.3. Validate empty login form

**File:** `specs/orangehrm-basic-operations/validate-empty-login-form.spec.ts`

**Steps:**
  1. Open the OrangeHRM login page.
    - expect: The login page is displayed.
  2. Leave the username and password fields empty.
    - expect: The fields remain empty.
  3. Click the Login button.
    - expect: Validation feedback is shown for the required fields.
    - expect: The user remains on the login page.

#### 1.4. Logout successfully after login

**File:** `specs/orangehrm-basic-operations/logout-successfully-after-login.spec.ts`

**Steps:**
  1. Log in with valid credentials.
    - expect: The dashboard is displayed.
  2. Open the user profile menu from the top-right area.
    - expect: The menu with logout options is displayed.
  3. Select Logout.
    - expect: The user is signed out.
    - expect: The login page is displayed again.
