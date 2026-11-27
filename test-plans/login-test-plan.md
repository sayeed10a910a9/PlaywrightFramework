# OrangeHRM Login and Password Recovery Test Plan

## Application Overview

Test the OrangeHRM demo login page and linked password recovery flow. The observed login page displays demo credentials Admin / admin123, Username and Password fields, a Login button, and a Forgot your password? link. Blank login and password-reset submissions show Required validation; invalid login credentials display Invalid credentials. Run each scenario independently from a fresh signed-out browser context. Submit password-reset requests only in a demo/test environment with safe email handling.

## Test Scenarios

### 1. Login and password recovery

**Seed:** `tests/seed.spec.ts`

#### 1.1. Log in with the displayed demo credentials

**File:** `tests/login/successful-login.spec.ts`

**Steps:**
  1. Start in a fresh browser context at https://opensource-demo.orangehrmlive.com/web/index.php/auth/login, signed out.
    - expect: The OrangeHRM Login page is displayed.
  2. Enter Admin in Username and admin123 in Password, then click Login.
    - expect: Authentication succeeds and the application navigates to the authenticated dashboard.
    - expect: The login form is no longer displayed and authenticated navigation or user controls are visible.
  3. Verify the resulting page and URL.
    - expect: The dashboard is usable and no login error is shown.
    - expect: Pass if the authenticated landing page is reached; fail if login is rejected, the login page remains, or an error is shown.

#### 1.2. Require both fields when login is submitted empty

**File:** `tests/login/required-fields-both-empty.spec.ts`

**Steps:**
  1. Start in a fresh signed-out browser context on the login page.
    - expect: Username and Password fields and the Login button are visible.
  2. Leave both fields empty and click Login.
    - expect: A Required validation message appears for Username and for Password.
    - expect: The user remains on the login page and is not authenticated.
  3. Confirm the form remains usable for correction.
    - expect: Both fields can be filled after validation.
    - expect: Pass if both required messages are shown and no authentication occurs; fail if either message is absent or navigation occurs.

#### 1.3. Require Username when Password is provided

**File:** `tests/login/required-username.spec.ts`

**Steps:**
  1. Start in a fresh signed-out browser context on the login page.
    - expect: The login form is ready for input.
  2. Leave Username empty, enter any non-empty value in Password, and click Login.
    - expect: A Required validation message appears for Username.
    - expect: The user remains on the login page and is not authenticated.
  3. Review the result.
    - expect: Pass if the missing Username is clearly identified and the form remains available; fail if submission authenticates or does not show the required validation.

#### 1.4. Require Password when Username is provided

**File:** `tests/login/required-password.spec.ts`

**Steps:**
  1. Start in a fresh signed-out browser context on the login page.
    - expect: The login form is ready for input.
  2. Enter Admin in Username, leave Password empty, and click Login.
    - expect: A Required validation message appears for Password.
    - expect: The user remains on the login page and is not authenticated.
  3. Review the result.
    - expect: Pass if the missing Password is clearly identified and the form remains available; fail if submission authenticates or does not show the required validation.

#### 1.5. Reject invalid login credentials

**File:** `tests/login/invalid-credentials.spec.ts`

**Steps:**
  1. Start in a fresh signed-out browser context on the login page.
    - expect: The login form is displayed without a previous submission error.
  2. Enter a username and password that are not valid for this demo environment, then click Login.
    - expect: An Invalid credentials alert is displayed.
    - expect: The user remains on the login page and is not authenticated.
  3. Review the result.
    - expect: Pass if the error is visible and the credentials can be corrected; fail if invalid credentials authenticate or no clear error appears.

#### 1.6. Mask password entry

**File:** `tests/login/password-masked.spec.ts`

**Steps:**
  1. Start in a fresh signed-out browser context on the login page.
    - expect: The Password field is visible.
  2. Enter a sample password into Password.
    - expect: The entered characters are masked in the field and are not displayed as plain text.
  3. Review the field presentation.
    - expect: Pass if the password remains masked while entered; fail if the value is rendered visibly as plain text.

#### 1.7. Open password recovery and cancel back to login

**File:** `tests/login/forgot-password-cancel.spec.ts`

**Steps:**
  1. Start in a fresh signed-out browser context on the login page.
    - expect: The Forgot your password? control is visible.
  2. Click Forgot your password?.
    - expect: The Reset Password page is displayed with instructions to enter a username, a Username field, and Cancel and Reset Password buttons.
  3. Click Cancel.
    - expect: The browser returns to the login page.
    - expect: The login form is available and no password reset has been submitted.
  4. Review the navigation result.
    - expect: Pass if Cancel returns to login without initiating a reset; fail if it submits a reset or leaves the user on an unintended page.

#### 1.8. Require Username on password recovery form

**File:** `tests/login/reset-password-required-username.spec.ts`

**Steps:**
  1. Start in a fresh signed-out browser context on the login page, then click Forgot your password?.
    - expect: The Reset Password form is displayed.
  2. Leave Username empty and click Reset Password.
    - expect: A Required validation message appears for Username.
    - expect: The user remains on the Reset Password page.
  3. Review the result.
    - expect: Pass if the missing Username is identified and no reset submission succeeds; fail if the form submits without the required value.

#### 1.9. Submit password recovery for a known demo account

**File:** `tests/login/reset-password-known-user.spec.ts`

**Steps:**
  1. Start in a fresh signed-out browser context on the login page, then open Forgot your password?.
    - expect: The Reset Password form is displayed.
  2. Enter the known demo account username Admin and click Reset Password. Run only where the demo environment is configured for safe test email handling.
    - expect: The application displays its password-reset confirmation state and does not reveal the account password.
    - expect: No real user's mailbox or account is affected.
  3. Review the response.
    - expect: Pass if a clear confirmation is shown and the flow does not disclose credentials; fail if the request errors unexpectedly, exposes a password, or causes an unintended real-world email/account effect.

#### 1.10. Handle an unknown username in password recovery

**File:** `tests/login/reset-password-unknown-user.spec.ts`

**Steps:**
  1. Start in a fresh signed-out browser context on the login page, then open Forgot your password?.
    - expect: The Reset Password form is displayed.
  2. Enter a deliberately nonexistent username and click Reset Password.
    - expect: The application handles the request without crashing and does not expose sensitive information.
    - expect: The response follows the product's documented account-enumeration policy.
  3. Review the response.
    - expect: Pass if the outcome is safe, stable, and consistent with the documented policy; fail if a stack trace, sensitive data, or unintended reset action is exposed.

#### 1.11. Handle unusually long invalid login input

**File:** `tests/login/long-invalid-credentials.spec.ts`

**Steps:**
  1. Start in a fresh signed-out browser context on the login page.
    - expect: The login form is displayed.
  2. Enter long but reasonable strings in both Username and Password, then click Login.
    - expect: The application remains responsive and handles the submission with validation or an invalid-credentials response.
    - expect: The page layout remains usable and no authenticated session is created.
  3. Review the result.
    - expect: Pass if the input is handled safely without a crash or unintended login; fail if the page breaks or accepts invalid credentials.
