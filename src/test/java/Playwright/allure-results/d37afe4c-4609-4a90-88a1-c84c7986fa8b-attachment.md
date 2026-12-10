# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: ..\.features-gen\tests\BDD\features\login.feature.spec.js >> Swag labs Login >> Invalid user login
- Location: .features-gen\tests\BDD\features\login.feature.spec.js:12:3

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: locator('.error-message-container.error').locator('[data-test="error"]')
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" locator('.error-message-container.error').locator('[data-test="error"]') with timeout 5000ms
  - waiting for locator('.error-message-container.error').locator('[data-test="error"]')

```

```yaml
- text: Swag Labs
- main:
  - form "Login":
    - textbox "Username"
    - textbox "Password": secret_sau
    - button "Login"
  - heading "Accepted usernames are:" [level=4]
  - text: standard_user locked_out_user problem_user performance_glitch_user error_user visual_user
  - heading "Password for all users:" [level=4]
  - text: secret_sauce
```

# Test source

```ts
  1  | import {expect} from "@playwright/test";
  2  | import {createBdd} from "playwright-bdd";
  3  | 
  4  | const {Given, When, Then} = createBdd();
  5  | 
  6  | Given('I am on the login page', async ({page}) => {
  7  |     // Step: Given I am on the login page
  8  |     await page.goto('/');
  9  | });
  10 | 
  11 | When('I enter valid credentials', async ({page}) => {
  12 |     // Step: When I enter valid credentials
  13 |     await page.getByRole('textbox', {name: 'Username'}).fill('standard_user');
  14 |     await page.getByLabel('Password').fill('secret_sauce');
  15 |     await page.getByRole('button', {name: 'Login'}).click();
  16 | });
  17 | 
  18 | Then('I should be redirected to the inventory page', async ({page}) => {
  19 |     // Step: Then I should be redirected to the inventory page
  20 |     await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
  21 |     await expect(page.locator('[data-test="inventory-item"]')).toHaveCount(6);
  22 |     await expect(page.locator('[data-test="title"]')).toHaveText('Products');
  23 | });
  24 | 
  25 | When('I log in with username {string} and password {string}', async ({page}, username: string, password: string) => {
  26 |     // Step: When I log in with username "<username>" and password "<password>"
  27 |     // Garde-fou : chaque scénario démarre avec un formulaire vierge (indépendance des scénarios).
  28 |     await expect(page.locator('[data-test="username"]')).toBeVisible();
  29 |     await expect(page.locator('[data-test="error"]')).toHaveCount(0);
  30 | 
  31 |     await page.locator('[data-test="username"]').fill(username);
  32 |     await page.locator('[data-test="password"]').fill(password);
  33 |     await page.locator('[data-test="login-button"]').click();
  34 | });
  35 | 
  36 | Then('I should see the login error {string}', async ({page}, expectedError: string) => {
  37 |     // Step: Then I should see the login error "<error>"
  38 |     const error = page.locator('[data-test="error"]');
  39 |     await expect(error).toBeVisible();
  40 |     await expect(error).toHaveText(expectedError);
  41 |     await expect(error).toHaveAttribute('role', 'alert');
  42 |     await expect(page.getByRole('alert')).toHaveCount(1);
  43 | });
  44 | 
  45 | Then('I should remain on the login page', async ({page}) => {
  46 |     // Step: And I should remain on the login page
  47 |     await expect(page).toHaveURL('https://www.saucedemo.com/');
  48 |     await expect(page).not.toHaveURL(/inventory\.html/);
  49 |     await expect(page.locator('[data-test="username"]')).toBeVisible();
  50 |     await expect(page.locator('[data-test="password"]')).toBeVisible();
  51 |     await expect(page.locator('[data-test="inventory-item"]')).toHaveCount(0);
  52 | });
  53 | 
  54 | When('I enter a password {string}', async ({page}, pwd: string) => {
  55 |     // Step: When I enter a password "secret_sa"
  56 |     await page.getByLabel('Password').fill(pwd);
  57 | });
  58 | 
  59 | Then('The sign-in error {string} is displayed', async ({page}, msg: string) => {
  60 |     // Step: Then the sign-in error "Epic sadface: Username and password do not match any user in this service" is displayed
  61 |     // From: tests\BDD\features\login.feature:11:5
  62 |     const errorAuth = page.locator(".error-message-container.error").locator('[data-test="error"]');
> 63 |     await expect(errorAuth).toBeVisible();
     |                             ^ Error: expect(locator).toBeVisible() failed
  64 |     await expect(errorAuth).toHaveCount(1);
  65 |     expect(errorAuth.innerText()).toEqual(msg);
  66 | });
```