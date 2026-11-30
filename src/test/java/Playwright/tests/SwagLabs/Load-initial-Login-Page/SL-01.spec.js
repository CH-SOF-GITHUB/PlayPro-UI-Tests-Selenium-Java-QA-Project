// spec: specs/swag-labs-ui-testing.md
// seed: tests/seed.spec.ts
import {test, expect} from '@playwright/test';

test.describe('Chargement et état initial de la page de connexion', () => {
    test('Navigation vers le seed et titre de la page', async ({page}) => {
        // 1. Naviguer vers l’URL du seed.
        await page.goto('https://www.saucedemo.com/');

        // 2. Relever le titre du document et le titre visible.
        await expect(page).toHaveURL('https://www.saucedemo.com/');
        await expect(page).toHaveTitle('Swag Labs');
        await expect(page.locator('.login_logo')).toHaveText('Swag Labs');
    });

    test('Présence des champs, du bouton et des informations de connexion', async ({page}) => {
        // 1. Naviguer vers l’URL du seed.
        await page.goto('https://www.saucedemo.com/');

        // 2. Relever les champs, le bouton et les textes d’aide affichés.
        await expect(page.getByRole('textbox', {name: 'Username'})).toBeVisible();
        await expect(page.getByLabel('Password')).toBeVisible();
        await expect(page.getByRole('button', {name: 'Login'})).toBeVisible();

        const credentials = page.locator('[data-test="login-credentials"]');
        await expect(credentials).toBeVisible();
        await expect(credentials).toContainText('Accepted usernames are:');
        await expect(credentials).toContainText('standard_user');

        const passwordHelp = page.locator('[data-test="login-password"]');
        await expect(passwordHelp).toBeVisible();
        await expect(passwordHelp).toContainText('Password for all users:');
        await expect(passwordHelp).toContainText('secret_sauce');
    });

    test('État initial sans saisie et parcours clavier', async ({page}) => {
        // 1. Naviguer vers l’URL du seed.
        await page.goto('https://www.saucedemo.com/');

        // 3. Observer l’état initial sans saisie, puis parcourir les champs au clavier.
        const username = page.getByRole('textbox', {name: 'Username'});
        const password = page.getByLabel('Password');
        const loginButton = page.getByRole('button', {name: 'Login'});
        await expect(username).toHaveValue('');
        await expect(password).toHaveValue('');
        await expect(loginButton).toBeEnabled();
        await expect(page.locator('[data-test="error"]')).toHaveCount(0);
        await expect(page.locator('.shopping_cart_badge')).toHaveCount(0);

        await page.keyboard.press('Tab');
        await expect(username).toBeFocused();
        await page.keyboard.press('Tab');
        await expect(password).toBeFocused();
        await page.keyboard.press('Tab');
        await expect(loginButton).toBeFocused();
    });
});
