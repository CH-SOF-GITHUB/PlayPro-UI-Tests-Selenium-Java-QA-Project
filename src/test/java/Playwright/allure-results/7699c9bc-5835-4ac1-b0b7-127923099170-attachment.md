# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: ..\.features-gen\tests\BDD\features\login.feature.spec.js >> Swag labs Login >> Swag Labs accepted username and password are displayed
- Location: .features-gen\tests\BDD\features\login.feature.spec.js:70:3

# Error details

```
Error: expect(locator).toHaveText(expected) failed

Locator: locator('#login_credentials')
Timeout: 5000ms
- Expected  - 2
+ Received  + 1

- Accepted usernames are:
-
+ Accepted usernames are:standard_userlocked_out_userproblem_userperformance_glitch_usererror_uservisual_user

Call log:
  - Expect "toHaveText" locator('#login_credentials') with timeout 5000ms
  - waiting for locator('#login_credentials')
    14 × locator resolved to <div id="login_credentials" class="login_credentials" data-test="login-credentials">…</div>
       - unexpected value "Accepted usernames are:standard_userlocked_out_userproblem_userperformance_glitch_usererror_uservisual_user"

```

```yaml
- heading "Accepted usernames are:" [level=4]
- text: standard_user locked_out_user problem_user performance_glitch_user error_user visual_user
```

# Test source

```ts
  4   | const {Given, When, Then, BeforeAll, AfterAll} = createBdd();
  5   | 
  6   | BeforeAll(async () => {
  7   |     console.log('Début de la suite de tests Playwright BDD');
  8   | });
  9   | 
  10  | AfterAll(async () => {
  11  |     console.log('Fin de la suite de tests Playwright BDD');
  12  | });
  13  | 
  14  | Given('I am on the login page', async ({page}) => {
  15  |     // Step: Given I am on the login page
  16  |     await page.goto('/');
  17  | });
  18  | 
  19  | When('I enter valid credentials', async ({page}) => {
  20  |     // Step: When I enter valid credentials
  21  |     await page.getByRole('textbox', {name: 'Username'}).fill('standard_user');
  22  |     await page.getByLabel('Password').fill('secret_sauce');
  23  |     await page.getByRole('button', {name: 'Login'}).click();
  24  | });
  25  | 
  26  | Then('I should be redirected to the inventory page', async ({page}) => {
  27  |     // Step: Then I should be redirected to the inventory page
  28  |     await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
  29  |     await expect(page.locator('[data-test="inventory-item"]')).toHaveCount(6);
  30  |     await expect(page.locator('[data-test="title"]')).toHaveText('Products');
  31  | });
  32  | 
  33  | When('I log in with username {string} and password {string}', async ({page}, username: string, password: string) => {
  34  |     // Step: When I log in with username "<username>" and password "<password>"
  35  |     // Garde-fou : chaque scénario démarre avec un formulaire vierge (indépendance des scénarios).
  36  |     await expect(page.locator('[data-test="username"]')).toBeVisible();
  37  |     await expect(page.locator('[data-test="error"]')).toHaveCount(0);
  38  | 
  39  |     await page.locator('[data-test="username"]').fill(username);
  40  |     await page.locator('[data-test="password"]').fill(password);
  41  |     await page.locator('[data-test="login-button"]').click();
  42  | });
  43  | 
  44  | Then('I should see the login error {string}', async ({page}, expectedError: string) => {
  45  |     // Step: Then I should see the login error "<error>"
  46  |     const error = page.locator('[data-test="error"]');
  47  |     await expect(error).toBeVisible();
  48  |     await expect(error).toHaveText(expectedError);
  49  |     await expect(error).toHaveAttribute('role', 'alert');
  50  |     await expect(page.getByRole('alert')).toHaveCount(1);
  51  | });
  52  | 
  53  | Then('I should remain on the login page', async ({page}) => {
  54  |     // Step: And I should remain on the login page
  55  |     await expect(page).toHaveURL('https://www.saucedemo.com/');
  56  |     await expect(page).not.toHaveURL(/inventory\.html/);
  57  |     await expect(page.locator('[data-test="username"]')).toBeVisible();
  58  |     await expect(page.locator('[data-test="password"]')).toBeVisible();
  59  |     await expect(page.locator('[data-test="inventory-item"]')).toHaveCount(0);
  60  | });
  61  | 
  62  | When('I enter username {string} and a password {string}', async ({page}, username: string, pwd: string) => {
  63  |     // Step: When I enter username "standard_user" and a password "secret_sau"
  64  |     // From: tests\BDD\features\login.feature:10:5
  65  |     await page.getByRole('textbox', {name: 'Username'}).fill(username);
  66  |     await page.getByLabel('Password').fill(pwd);
  67  | });
  68  | 
  69  | When('I click in Login button', async ({page}) => {
  70  |     // Step: And I click in Login button
  71  |     // From: tests\BDD\features\login.feature:11:5
  72  |     await page.getByRole('button', {name: 'Login'}).click();
  73  | });
  74  | 
  75  | Then('The sign-in error {string} is displayed', async ({page}, msg: string) => {
  76  |     // Step: Then the sign-in error "<msg>" is displayed
  77  |     const errorAuth = page.locator('[data-test="error"]');
  78  |     await expect(errorAuth).toBeVisible();
  79  |     await expect(errorAuth).toHaveCount(1);
  80  |     await expect(errorAuth).toHaveText(msg);
  81  | });
  82  | 
  83  | Then('The logo {string} should be visible', async ({page}, logo: string) => {
  84  |     // Step: Then The logo "Swag Labs" should be visible
  85  |     // From: tests\BDD\features\login.feature:36:5
  86  |     const logoElement = page.locator('.login_logo');
  87  |     await expect(logoElement).toBeVisible();
  88  |     await expect(logoElement).toHaveCount(1);
  89  |     await expect(logoElement).toHaveText(logo);
  90  | });
  91  | 
  92  | Then('List of accepted username should be visible', async ({page}) => {
  93  |     // Step: Then List of accepted username should be visible
  94  |     // From: tests\BDD\features\login.feature:41:5
  95  |     const listOfUsername = page.locator('#login_credentials');
  96  |     await expect(listOfUsername).toBeVisible();
  97  |     await expect(listOfUsername).toHaveCount(1);
  98  | });
  99  | 
  100 | Then('List of accepted username should have a correct title', async ({page}) => {
  101 |     // Step: And List of accepted username should have a correct title
  102 |     // From: tests\BDD\features\login.feature:42:5
  103 |     const listOfUsername = page.locator('#login_credentials');
> 104 |     await expect(listOfUsername).toHaveText('Accepted usernames are:\n');
      |                                  ^ Error: expect(locator).toHaveText(expected) failed
  105 | });
  106 | 
  107 | Then('List of accepted password should be visible', async ({page}) => {
  108 |     // Step: And List of accepted password should be visible
  109 |     // From: tests\BDD\features\login.feature:43:5
  110 |     const listOfPassword = page.locator('#login_password');
  111 |     await expect(listOfPassword).toBeVisible();
  112 |     await expect(listOfPassword).toHaveCount(1);
  113 | });
  114 | 
  115 | Then('List of accepted password should have a correct title', async ({page}) => {
  116 |     // Step: And List of accepted password should have a correct title
  117 |     // From: tests\BDD\features\login.feature:44:5
  118 |     const listOfPassword = page.locator('#login_password');
  119 |     await expect(listOfPassword).toHaveText('Password for all users:\n');
  120 | });
```