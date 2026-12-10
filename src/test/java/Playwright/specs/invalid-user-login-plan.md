# Swag Labs – Invalid User Login (BDD)

Focused BDD test plan for the Swag Labs (SauceDemo) login form at <https://www.saucedemo.com/>, covering spec
**SL-04 – Identifiants invalides et utilisateur bloqué** as an extension of `tests/BDD/features/login.feature`.

## Application Overview

The app under test is the SauceDemo demo storefront. The login screen at `/` exposes a form with a Username field, a
Password field and a Login submit button, plus a static credentials hint panel. All demo accounts share the password
`secret_sauce`. Authentication failures are reported in a single dismissible banner rendered *inside the form*, and the
page never leaves `/` on failure.

### Current state of the feature file

`tests/BDD/features/login.feature` already contains:

```gherkin
Feature: Swag labs Login

  Scenario: Valid user login
    Given I am on the login page
    When I enter valid credentials
    Then I should be redirected to the inventory page

  Scenario: Invalid user login
    Given I am on the login page
    When I enter a
```

The second scenario block is **incomplete** (it ends mid-sentence at `When I enter a`). This plan completes that block and
adds the matching playwright-bdd step definitions in `tests/BDD/steps/login.step.ts`. The `Given I am on the login page`
step already exists and must be reused as-is (`await page.goto('/')`, `baseURL = https://www.saucedemo.com`).

### Key facts confirmed live in the browser (2026-12-10)

- Stable hooks: `[data-test="username"]`, `[data-test="password"]`, `[data-test="login-button"]`, and
  `[data-test="error"]` for the message (an `h3` with `role="alert"`).
- The wrapper `.error-message-container` has **no `data-test` attribute**. It always exists in the DOM but is empty on a
  fresh page; after a failure it gains the `error` class and contains the `[data-test="error"]` heading.
- `[data-test="error"]` does **not** exist before the first submit (0 matches); it is created on failure. Use
  `toBeVisible()` / `toHaveText()` so Playwright's auto-waiting covers the render.
- Unknown username + `secret_sauce` and `standard_user` + wrong password return the **identical** generic message, so the
  text never reveals which field is wrong.
- `locked_out_user` + `secret_sauce` returns a **distinct** message.
- After every failed login the URL stays exactly `https://www.saucedemo.com/`; there is no redirect to
  `/inventory.html` and no `session-username` cookie is written.
- Both fields keep their typed values after a failure and both inputs receive the `error` class.
- A second failed attempt **replaces** the message (a single `[role="alert"]` node, never stacked), and the error does
  **not** auto-clear while typing.

## Locator Reference

| Purpose | Selector | Notes |
| --- | --- | --- |
| Username field | `[data-test="username"]` | `input[type=text]`, `id="user-name"`, `aria-label="Username"`; also `page.getByRole('textbox', { name: 'Username' })` |
| Password field | `[data-test="password"]` | `input[type=password]`, `id="password"`, `aria-label="Password"`; also `page.getByLabel('Password')` |
| Login button | `[data-test="login-button"]` | `input[type=submit]`, `id="login-button"`, `value="Login"`; also `page.getByRole('button', { name: 'Login' })` |
| Login form | `form[aria-label="Login"]` | Useful as a scoping root |
| Error container | `.error-message-container` | **No `data-test`.** Empty on load; gets class `error-message-container error` after failure |
| Error message | `[data-test="error"]` | `h3`, `role="alert"`, `textContent` is *exactly* the message (the dismiss button contributes no text); also `page.getByRole('alert')` |
| Dismiss button | `[data-test="error-button"]` | `aria-label="Dismiss error"`; present only while an error is shown |

## Verified Error Messages and Post-Failure State

| Case | Username | Password | Exact error text |
| --- | --- | --- | --- |
| Unknown user | `unknown_user` | `secret_sauce` | `Epic sadface: Username and password do not match any user in this service` |
| Wrong password | `standard_user` | `secret_sau` | `Epic sadface: Username and password do not match any user in this service` |
| Locked out user | `locked_out_user` | `secret_sauce` | `Epic sadface: Sorry, this user has been locked out.` |
| Both fields empty | *(empty)* | *(empty)* | `Epic sadface: Username is required` |
| Password missing | `standard_user` | *(empty)* | `Epic sadface: Password is required` |
| Username missing | *(empty)* | `secret_sauce` | `Epic sadface: Username is required` |
| Direct `/inventory.html` hit without session | – | – | `Epic sadface: You can only access '/inventory.html' when you are logged in.` |

**URL observed after a failed login:** `https://www.saucedemo.com/` (exact — no query string, no hash, no trailing path).
For contrast, a **successful** login lands on `https://www.saucedemo.com/inventory.html`.

## Recommended Gherkin

Replace the incomplete tail of `login.feature` (the `When I enter a` line) so the feature reads:

```gherkin
Feature: Swag labs Login

  Scenario: Valid user login
    Given I am on the login page
    When I enter valid credentials
    Then I should be redirected to the inventory page

  Scenario Outline: Invalid user login
    Given I am on the login page
    When I log in with username "<username>" and password "<password>"
    Then I should see the login error "<error>"
    And I should remain on the login page

    Examples:
      | username        | password     | error                                                                     |
      | unknown_user    | secret_sauce | Epic sadface: Username and password do not match any user in this service |
      | standard_user   | secret_sau   | Epic sadface: Username and password do not match any user in this service |
      | locked_out_user | secret_sauce | Epic sadface: Sorry, this user has been locked out.                       |
```

### Why a Scenario Outline

SL-04 requires three credential combinations, and all three share the same `Given` and the same two `Then` assertions —
only the *data* and the *expected message* differ. An outline keeps one named scenario (`Invalid user login`), one copy of
the assertions, and puts the three rows in a readable table. It also makes the "generic message is identical for unknown
user and wrong password" requirement self-documenting.

### Minimal single-case alternative

If a plain scenario is preferred over an outline, this version keeps the same step wording and is satisfied by the same
step definitions:

```gherkin
  Scenario: Invalid user login
    Given I am on the login page
    When I log in with username "unknown_user" and password "secret_sauce"
    Then I should see the login error "Epic sadface: Username and password do not match any user in this service"
    And I should remain on the login page
```

## Step Definitions

Add to `tests/BDD/steps/login.step.ts` (reuses the existing `Given('I am on the login page')` unchanged):

```ts
When('I log in with username {string} and password {string}', async ({page}, username: string, password: string) => {
    // Step: When I log in with username "<username>" and password "<password>"
    // Guard: each scenario must start from a clean login form (scenario independence).
    await expect(page.locator('[data-test="username"]')).toBeVisible();
    await expect(page.locator('[data-test="error"]')).toHaveCount(0);

    await page.locator('[data-test="username"]').fill(username);
    await page.locator('[data-test="password"]').fill(password);
    await page.locator('[data-test="login-button"]').click();
});

Then('I should see the login error {string}', async ({page}, expectedError: string) => {
    // Step: Then I should see the login error "<error>"
    const error = page.locator('[data-test="error"]');
    await expect(error).toBeVisible();
    await expect(error).toHaveText(expectedError);          // exact match, no trimming needed
    await expect(error).toHaveAttribute('role', 'alert');   // accessible + stable hook
    await expect(page.getByRole('alert')).toHaveCount(1);   // banner is replaced, never stacked
});

Then('I should remain on the login page', async ({page}) => {
    // Step: And I should remain on the login page
    await expect(page).toHaveURL('https://www.saucedemo.com/');   // exact: no redirect happened
    await expect(page).not.toHaveURL(/inventory\.html/);          // explicit anti-redirect guard
    await expect(page.locator('[data-test="username"]')).toBeVisible();
    await expect(page.locator('[data-test="password"]')).toBeVisible();
    await expect(page.locator('[data-test="inventory-item"]')).toHaveCount(0);
});
```

### Mapping of each Gherkin line to selectors and assertions

| Gherkin line | Implementation |
| --- | --- |
| `Given I am on the login page` | *existing* — `await page.goto('/')` → `https://www.saucedemo.com/` |
| `When I log in with username "<username>" and password "<password>"` | `fill('[data-test="username"]')`, `fill('[data-test="password"]')`, `click('[data-test="login-button"]')`; pre-asserts the error node count is 0 |
| `Then I should see the login error "<error>"` | `toBeVisible()` + `toHaveText(exact)` on `[data-test="error"]`, `toHaveAttribute('role','alert')`, `getByRole('alert')` count 1 |
| `And I should remain on the login page` | `toHaveURL('https://www.saucedemo.com/')`, `not.toHaveURL(/inventory\.html/)`, username+password still visible, `[data-test="inventory-item"]` count 0 |

## Test Scenarios

### 1. Swag Labs – Invalid user login (SL-04)

**Seed:** `tests/seed.spec.ts` · **Feature:** `tests/BDD/features/login.feature`

#### 1.1. Invalid user login – unknown username with the valid password

**Steps:**
1. `Given I am on the login page`
   - The login form is displayed at `https://www.saucedemo.com/` with empty Username and Password fields.
   - No `[data-test="error"]` node exists yet (0 matches).
2. `When I log in with username "unknown_user" and password "secret_sauce"`
   - Username and Password are filled and the Login button is clicked.
3. `Then I should see the login error "Epic sadface: Username and password do not match any user in this service"`
   - `[data-test="error"]` is visible, has `role="alert"`, and its exact text matches.
   - The message does not name the offending field.
4. `And I should remain on the login page`
   - Page URL is exactly `https://www.saucedemo.com/`.
   - URL does not match `/inventory\.html/`.
   - `[data-test="inventory-item"]` count is 0.

#### 1.2. Invalid user login – standard_user with a wrong password

**Steps:**
1. `Given I am on the login page`
   - Fresh login form with no error banner.
2. `When I log in with username "standard_user" and password "secret_sau"`
   - Form submitted with a valid username and an incorrect password.
3. `Then I should see the login error "Epic sadface: Username and password do not match any user in this service"`
   - The error text is byte-identical to the unknown-username case (generic message, no field hint).
4. `And I should remain on the login page`
   - URL is `https://www.saucedemo.com/`.
   - No inventory items rendered.

#### 1.3. Invalid user login – locked_out_user with the valid password

**Steps:**
1. `Given I am on the login page`
   - Fresh login form with no error banner.
2. `When I log in with username "locked_out_user" and password "secret_sauce"`
   - Form submitted with a known but locked account.
3. `Then I should see the login error "Epic sadface: Sorry, this user has been locked out."`
   - The message differs from the generic invalid-credentials message and mentions the lock.
4. `And I should remain on the login page`
   - URL is `https://www.saucedemo.com/`.
   - No session established (`/inventory.html` remains inaccessible).

#### 1.4. Negative – empty fields are rejected before any credential check

**Steps:**
1. `Given I am on the login page`
   - Form is empty.
2. `When I click Login without filling any field`
   - Submission is blocked client-side (no network authentication attempt).
3. `Then I should see the login error "Epic sadface: Username is required"`
   - Username validation wins when both fields are empty.
4. `And submitting only a username yields "Epic sadface: Password is required"`
   - Password validation fires when only the username is present.

#### 1.5. Negative – no session is created by a failed login

**Steps:**
1. `Given I am on the login page`
   - No `session-username` cookie present.
2. `When I log in with username "unknown_user" and password "secret_sauce"`
   - Generic error shown; `document.cookie` remains empty.
3. `And I navigate directly to https://www.saucedemo.com/inventory.html`
   - The app redirects back to `https://www.saucedemo.com/`.
   - Error reads `Epic sadface: You can only access '/inventory.html' when you are logged in.`
   - 0 inventory items rendered.

#### 1.6. Regression – error banner can be dismissed and a later valid login still succeeds

**Steps:**
1. `Given I am on the login page`
   - Fresh form.
2. `When I fail a login, then click [data-test="error-button"]`
   - `[data-test="error"]` is removed and `.error-message-container` loses the `error` class.
3. `And I log in with standard_user / secret_sauce`
   - Login succeeds.
4. `Then I should be redirected to the inventory page`
   - URL is `https://www.saucedemo.com/inventory.html`.
   - 6 `[data-test="inventory-item"]` nodes and the `Products` title are visible.
   - No error banner remains.

## Assumptions and Constraints

- Each scenario runs in a fresh Playwright browser context, so no session or error state leaks between scenarios.
- The tests are read-only against the public demo site; no order data is created and no personal data is entered.
- Validation is client-side (React) — the error appears synchronously after submit. No `waitForTimeout` is needed or
  allowed; use `expect` auto-waiting only.
- Password masking (`type="password"`) and the "which field is wrong is never disclosed" property are the only security
  behaviours under test here; brute-force throttling, CAPTCHA and lockout counters are out of scope for SauceDemo.
- `hidden`/inaccessible protected-page behaviour is covered once here (1.5) and in depth by SL-06.

## Out of Scope

- `problem_user`, `visual_user`, `performance_glitch_user`, `error_user` rendering behaviour (SL-05).
- Full checkout flow and cart persistence (SL-11 to SL-19).
- API-level auth tests (`tests/API-Testing`).

## How to Run

```bash
npx bddgen && npx playwright test --project=bdd
# single scenario by line:
npx bddgen && npx playwright test --project=bdd -g "Invalid user login"
```
