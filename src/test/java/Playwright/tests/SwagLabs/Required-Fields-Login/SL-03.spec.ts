// spec: specs/swag-labs-ui-testing.md
// seed: tests/seed.spec.ts
import {test, expect} from '@playwright/test';

test.describe('Validation des champs obligatoires de la connexion', () => {
    test('TC01: Soumission avec les deux champs vides', async ({page}) => {
        let expectedErrorMsg = 'Epic sadface: Username is required';

        // 1. Naviguer vers la page de connexion du seed.
        await page.goto('https://www.saucedemo.com/');

        // 2. Cliquer sur `Login` sans rien saisir et relever le message affiché.
        await page.getByRole('button', {name: 'Login'}).click();

        // 3. Vérifier le message lié au champ utilisateur et l'absence de redirection.
        await expect(page.locator('[data-test="error"]')).toHaveText(expectedErrorMsg);
        await expect(page).toHaveURL('https://www.saucedemo.com/');
        await expect(page.getByRole('button', {name: 'Login'})).toBeVisible();
    });

    test('TC02: Soumission avec le mot de passe seul', async ({page}) => {
        let expectedErrorMsg = 'Epic sadface: Username is required';

        // 1. Naviguer vers la page de connexion du seed.
        await page.goto('https://www.saucedemo.com/');

        // 2. Saisir uniquement le mot de passe, puis soumettre à nouveau (valeur synthétique).
        await page.getByLabel('Password').fill('secret_sauce');
        await page.getByRole('button', {name: 'Login'}).click();

        // 3. Vérifier que l’erreur porte toujours sur l'identifiant manquant.
        await expect(page.locator('[data-test="error"]')).toHaveText(expectedErrorMsg);
        await expect(page.getByRole('textbox', {name: 'Username'})).toHaveValue('');
    });

    test('TC03: Soumission avec l`identifiant seul', async ({page}) => {
        let expectedErrorMsg = 'Epic sadface: Password is required';

        // 1. Naviguer vers la page de connexion du seed.
        await page.goto('https://www.saucedemo.com/');

        // 2. Effacer les champs, saisir uniquement l'identifiant, puis soumettre.
        await page.getByRole('textbox', {name: 'Username'}).fill('standard_user');
        await page.getByRole('button', {name: 'Login'}).click();

        // 3. Vérifier que l’erreur porte sur le mot de passe manquant.
        await expect(page.locator('[data-test="error"]')).toHaveText(expectedErrorMsg);
        await expect(page.getByLabel('Password')).toHaveValue('');
    });

    test('TC04: Fermeture du message d`erreur', async ({page}) => {
        // 1. Naviguer vers la page de connexion du seed.
        await page.goto('https://www.saucedemo.com/');

        // 2. Déclencher l’erreur, puis cliquer sur son bouton de fermeture.
        await page.getByRole('button', {name: 'Login'}).click();
        await expect(page.locator('[data-test="error"]')).toBeVisible();
        await page.locator('[data-test="error-button"]').click();

        // 3. Vérifier la disparition du message sans blocage du formulaire.
        await expect(page.locator('[data-test="error"]')).toHaveCount(0);
        await expect(page.getByRole('button', {name: 'Login'})).toBeEnabled();
    });

    test('TC04: Connexion valide après fermeture de l`erreur', async ({page}) => {
        // 1. Naviguer vers la page de connexion du seed.
        await page.goto('https://www.saucedemo.com/');

        // 2. Déclencher l'erreur
        await page.getByRole('button', {name: 'Login'}).click();
        // 3. Fermer l'erreur
        await page.locator('[data-test="error-button"]').click();
        // 4. Saisir des identifiants valides
        await page.getByRole('textbox', {name: 'Username'}).fill('standard_user');
        await page.getByLabel('Password').fill('secret_sauce');

        // 5. Soumettre et vérifier que la connexion redevient possible.
        await page.getByRole('button', {name: 'Login'}).click();
        await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
    });

    test('TC05: Absence de session après une soumission invalide', async ({page}) => {
        // 1. Naviguer vers la page de connexion du seed.
        await page.goto('https://www.saucedemo.com/');

        // 2. Soumettre un formulaire invalide
        await page.getByRole('textbox', {name: 'Username'}).fill('standard_user');
        await page.getByLabel('Password').fill('secret_sauceee');
        await page.getByRole('button', {name: 'Login'}).click();
        // 3. Tenter un accès direct au catalogue
        await page.goto('https://www.saucedemo.com/inventory.html');

        // 4. Vérifier que l'accès est refusé faute de session.
        await expect(page.locator('[data-test="error"]')).toHaveText("Epic sadface: You can only access '/inventory.html' when you are logged in.");
        await expect(page.locator('.inventory_item')).toHaveCount(0);
    });
});
