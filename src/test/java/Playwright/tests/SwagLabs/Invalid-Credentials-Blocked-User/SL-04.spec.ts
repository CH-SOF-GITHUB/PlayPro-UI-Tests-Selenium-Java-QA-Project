// spec: specs/swag-labs-ui-testing.md
// seed: tests/seed.spec.ts
import {test, expect} from '@playwright/test';

test.describe('TC01: Identifiants invalides et utilisateur bloqué', () => {
    test('Identifiant inconnu avec le bon mot de passe', async ({page}) => {
        // 1. Naviguer vers la page de connexion du seed.
        await page.goto('https://www.saucedemo.com/');

        // 2. Saisir un identifiant inconnu avec le bon mot de passe, puis soumettre.
        await page.getByRole('textbox', {name: 'Username'}).fill('locked_out__user');
        await page.getByLabel('Password').fill('secret_sauce');
        await page.getByRole('button', {name: 'Login'}).click();

        // 3. Vérifier le message générique et l'absence de redirection.
        await expect(page.locator('[data-test="error"]')).toHaveText('Epic sadface: Username and password do not match any user in this service');
        await expect(page).toHaveURL('https://www.saucedemo.com/');
    });

    test('TC02: Mot de passe erroné pour un utilisateur valide', async ({page}) => {
        // 1. Naviguer vers la page de connexion du seed.
        await page.goto('https://www.saucedemo.com/');

        // 2. Saisir `standard_user` avec un mot de passe erroné, puis soumettre.
        await page.getByRole('textbox', {name: 'Username'}).fill('standard_user');
        await page.getByLabel('Password').fill('secret_sau');
        await page.getByRole('button', {name: 'Login'}).click();

        // 3. Vérifier le même message générique, sans indication du champ fautif.
        await expect(page.locator('[data-test="error"]')).toHaveText('Epic sadface: Username and password do not match any user in this service');
        await expect(page).toHaveURL('https://www.saucedemo.com/');
    });

    test('TC03: Utilisateur bloqué', async ({page}) => {
        // 1. Naviguer vers la page de connexion du seed.
        await page.goto('https://www.saucedemo.com/');

        // 2. Saisir `locked_out_user` avec le mot de passe de démonstration, puis soumettre.
        await page.getByRole('textbox', {name: 'Username'}).fill('locked_out_user');
        await page.getByLabel('Password').fill('secret_sauce');
        await page.getByRole('button', {name: 'Login'}).click();

        // 3. Vérifier le message spécifique au compte bloqué.
        await expect(page.locator('[data-test="error"]')).toHaveText('Epic sadface: Sorry, this user has been locked out.');
        await expect(page).toHaveURL('https://www.saucedemo.com/');
    });

    test('TC04: Messages génériques identiques pour les identifiants invalides', async ({page}) => {
        // 1. Naviguer vers la page de connexion du seed.
        await page.goto('https://www.saucedemo.com/');

        // 2. Provoquer deux échecs distincts : identifiant inconnu, puis mot de passe erroné.
        await page.getByRole('textbox', {name: 'Username'}).fill('locked_out__user');
        await page.getByLabel('Password').fill('secret_sauce');
        await page.getByRole('button', {name: 'Login'}).click();
        const unknownUserError = await page.locator('[data-test="error"]').innerText();

        await page.getByRole('textbox', {name: 'Username'}).fill('standard_user');
        await page.getByLabel('Password').fill('secret_sau');
        await page.getByRole('button', {name: 'Login'}).click();
        const wrongPasswordError = await page.locator('[data-test="error"]').innerText();

        // 3. Vérifier que les deux cas produisent exactement le même message générique.
        expect(unknownUserError).toBe(wrongPasswordError);
        expect(unknownUserError).toBe('Epic sadface: Username and password do not match any user in this service');
    });

    test('TC05: Absence de session après identifiant inconnu', async ({page}) => {
        // 1. Naviguer vers la page de connexion du seed.
        await page.goto('https://www.saucedemo.com/');

        // 2. Échouer la connexion, puis tenter un accès direct au catalogue.
        await page.getByRole('textbox', {name: 'Username'}).fill('locked_out__user');
        await page.getByLabel('Password').fill('secret_sauce');
        await page.getByRole('button', {name: 'Login'}).click();
        await page.goto('https://www.saucedemo.com/inventory.html');

        // 3. Vérifier que l'accès est refusé faute de session.
        await expect(page.locator('[data-test="error"]')).toHaveText("Epic sadface: You can only access '/inventory.html' when you are logged in.");
        await expect(page.locator('.inventory_item')).toHaveCount(0);
    });

    test('TC06: Absence de session après mot de passe erroné', async ({page}) => {
        // 1. Naviguer vers la page de connexion du seed.
        await page.goto('https://www.saucedemo.com/');

        // 2. Échouer la connexion, puis tenter un accès direct au catalogue.
        await page.getByRole('textbox', {name: 'Username'}).fill('standard_user');
        await page.getByLabel('Password').fill('secret_sau');
        await page.getByRole('button', {name: 'Login'}).click();
        await page.goto('https://www.saucedemo.com/inventory.html');

        // 3. Vérifier que l'accès est refusé faute de session.
        await expect(page.locator('[data-test="error"]')).toHaveText("Epic sadface: You can only access '/inventory.html' when you are logged in.");
        await expect(page.locator('.inventory_item')).toHaveCount(0);
    });

    test('TC07: Absence de session après utilisateur bloqué', async ({page}) => {
        // 1. Naviguer vers la page de connexion du seed.
        await page.goto('https://www.saucedemo.com/');

        // 2. Échouer la connexion, puis tenter un accès direct au catalogue.
        await page.getByRole('textbox', {name: 'Username'}).fill('locked_out_user');
        await page.getByLabel('Password').fill('secret_sauce');
        await page.getByRole('button', {name: 'Login'}).click();
        await page.goto('https://www.saucedemo.com/inventory.html');

        // 3. Vérifier que l'accès est refusé faute de session.
        await expect(page.locator('[data-test="error"]')).toHaveText("Epic sadface: You can only access '/inventory.html' when you are logged in.");
        await expect(page.locator('.inventory_item')).toHaveCount(0);
    });

    test('TC08: Connexion valide après une tentative sur un compte bloqué', async ({page}) => {
        // 1. Naviguer vers la page de connexion du seed.
        await page.goto('https://www.saucedemo.com/');

        // 2. Provoquer l’erreur du compte bloqué, la fermer, puis saisir des identifiants valides.
        await page.getByRole('textbox', {name: 'Username'}).fill('locked_out_user');
        await page.getByLabel('Password').fill('secret_sauce');
        await page.getByRole('button', {name: 'Login'}).click();
        await page.locator('[data-test="error-button"]').click();
        await page.getByRole('textbox', {name: 'Username'}).fill('standard_user');
        await page.getByLabel('Password').fill('secret_sauce');

        // 3. Vérifier que l'échec précédent ne bloque pas une connexion valide.
        await page.getByRole('button', {name: 'Login'}).click();
        await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
        await expect(page.locator('[data-test="error"]')).toHaveCount(0);
    });
});
