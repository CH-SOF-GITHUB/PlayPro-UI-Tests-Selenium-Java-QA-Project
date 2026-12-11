import {expect} from "@playwright/test";
import {createBdd} from "playwright-bdd";

const {Given, When, Then, BeforeAll, AfterAll} = createBdd();

BeforeAll(async () => {
    console.log('Début de la suite de tests Playwright BDD');
});

AfterAll(async () => {
    console.log('Fin de la suite de tests Playwright BDD');
});

Given('I am on the login page', async ({page}) => {
    // Step: Given I am on the login page
    await page.goto('/');
});

When('I enter valid credentials', async ({page}) => {
    // Step: When I enter valid credentials
    await page.getByRole('textbox', {name: 'Username'}).fill('standard_user');
    await page.getByLabel('Password').fill('secret_sauce');
    await page.getByRole('button', {name: 'Login'}).click();
});

Then('I should be redirected to the inventory page', async ({page}) => {
    // Step: Then I should be redirected to the inventory page
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
    await expect(page.locator('[data-test="inventory-item"]')).toHaveCount(6);
    await expect(page.locator('[data-test="title"]')).toHaveText('Products');
});

When('I log in with username {string} and password {string}', async ({page}, username: string, password: string) => {
    // Step: When I log in with username "<username>" and password "<password>"
    // Garde-fou : chaque scénario démarre avec un formulaire vierge (indépendance des scénarios).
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
    await expect(error).toHaveText(expectedError);
    await expect(error).toHaveAttribute('role', 'alert');
    await expect(page.getByRole('alert')).toHaveCount(1);
});

Then('I should remain on the login page', async ({page}) => {
    // Step: And I should remain on the login page
    await expect(page).toHaveURL('https://www.saucedemo.com/');
    await expect(page).not.toHaveURL(/inventory\.html/);
    await expect(page.locator('[data-test="username"]')).toBeVisible();
    await expect(page.locator('[data-test="password"]')).toBeVisible();
    await expect(page.locator('[data-test="inventory-item"]')).toHaveCount(0);
});

When('I enter username {string} and a password {string}', async ({page}, username: string, pwd: string) => {
    // Step: When I enter username "<username>" and a password "<password>"
    await page.getByRole('textbox', {name: 'Username'}).fill(username);
    await page.getByLabel('Password').fill(pwd);
});

When('I click in Login button', async ({page}) => {
    // Step: And I click in Login button
    await page.getByRole('button', {name: 'Login'}).click();
});

Then('The sign-in error {string} is displayed', async ({page}, msg: string) => {
    // Step: Then the sign-in error "<msg>" is displayed
    const errorAuth = page.locator('[data-test="error"]');
    await expect(errorAuth).toBeVisible();
    await expect(errorAuth).toHaveCount(1);
    await expect(errorAuth).toHaveText(msg);
});

Then('The logo {string} should be visible', async ({page}, logo: string) => {
    // Step: Then The logo "Swag Labs" should be visible
    const logoElement = page.locator('.login_logo');
    await expect(logoElement).toBeVisible();
    await expect(logoElement).toHaveCount(1);
    await expect(logoElement).toHaveText(logo);
});

Then('List of accepted username should be visible', async ({page}) => {
    // Step: Then List of accepted username should be visible
    const listOfUsername = page.locator('[data-test="login-credentials"]');
    await expect(listOfUsername).toBeVisible();
    await expect(listOfUsername).toHaveCount(1);
});

Then('List of accepted username should have a correct title', async ({page}) => {
    // Step: And List of accepted username should have a correct title
    const listOfUsername = page.locator('[data-test="login-credentials"]');
    await expect(listOfUsername).toContainText('Accepted usernames are:');
    await expect(listOfUsername).toContainText('standard_user');
});

Then('List of accepted password should be visible', async ({page}) => {
    // Step: And List of accepted password should be visible
    const listOfPassword = page.locator('[data-test="login-password"]');
    await expect(listOfPassword).toBeVisible();
    await expect(listOfPassword).toHaveCount(1);
});

Then('List of accepted password should have a correct title', async ({page}) => {
    // Step: And List of accepted password should have a correct title
    const listOfPassword = page.locator('[data-test="login-password"]');
    await expect(listOfPassword).toContainText('Password for all users:');
    await expect(listOfPassword).toContainText('secret_sauce');
});
