// spec: specs/swag-labs-ui-testing.md
// seed: tests/seed.spec.ts
import {test, expect} from '@playwright/test';

test.describe('Connexion avec un compte valide', () => {
    test('Saisie des identifiants valides', async ({page}) => {
        // 1. Naviguer vers la page de connexion du seed.
        await page.goto('https://www.saucedemo.com/');

        // 2. Saisir `standard_user` et le mot de passe de démonstration.
        await page.getByRole('textbox', {name: 'Username'}).fill('standard_user');
        await page.getByLabel('Password').fill('secret_sauce');

        // 3. Vérifier que les valeurs sont bien dans les champs avant la soumission.
        await expect(page.getByRole('textbox', {name: 'Username'})).toHaveValue('standard_user');
        await expect(page.getByLabel('Password')).toHaveValue('secret_sauce');
    });

    test('Redirection vers le catalogue après clic sur Login', async ({page}) => {
        // 1. Naviguer vers la page de connexion du seed.
        await page.goto('https://www.saucedemo.com/');

        // 2. Saisir les identifiants et cliquer sur `Login`.
        await page.getByRole('textbox', {name: 'Username'}).fill('standard_user');
        await page.getByLabel('Password').fill('secret_sauce');
        await page.getByRole('button', {name: 'Login'}).click();

        // 3. Observer l'URL finale : le formulaire laisse place au catalogue.
        await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
        await expect(page.getByRole('button', {name: 'Login'})).toHaveCount(0);
    });

    test('Affichage de l’en-tête et de la grille de produits', async ({page}) => {
        // 1. Naviguer vers la page de connexion du seed.
        await page.goto('https://www.saucedemo.com/');

        // 2. Se connecter avec le compte valide.
        await page.getByRole('textbox', {name: 'Username'}).fill('standard_user');
        await page.getByLabel('Password').fill('secret_sauce');
        await page.getByRole('button', {name: 'Login'}).click();

        // 3. Observer l'en-tête et la grille de produits du catalogue.
        await expect(page).toHaveTitle('Swag Labs');
        await expect(page.locator('.app_logo')).toHaveText('Swag Labs');
        await expect(page.locator('.inventory_item')).toHaveCount(6);
        await expect(page.getByRole('button', {name: 'Add to cart', exact: true})).toHaveCount(6);
    });

    test('Absence de message d’erreur et panier vide après connexion', async ({page}) => {
        // 1. Naviguer vers la page de connexion du seed.
        await page.goto('https://www.saucedemo.com/');

        // 2. Se connecter avec le compte valide.
        await page.getByRole('textbox', {name: 'Username'}).fill('standard_user');
        await page.getByLabel('Password').fill('secret_sauce');
        await page.getByRole('button', {name: 'Login'}).click();

        // 3. Vérifier qu'aucune erreur ne subsiste et que le panier est vide.
        await expect(page.locator('[data-test="error"]')).toHaveCount(0);
        await expect(page.locator('.shopping_cart_badge')).toHaveCount(0);
        await expect(page.getByRole('button', {name: 'Cart, empty'})).toBeVisible();
    });
});
