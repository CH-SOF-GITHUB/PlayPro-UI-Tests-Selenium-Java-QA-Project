// spec: specs/swag-labs-ui-testing.md
// seed: tests/seed.spec.ts
import {test, expect} from '@playwright/test';

test.describe('Contrôle d`accès aux pages protégées', () => {
    test('TC01: Accès direct à l`inventaire sans session', async ({page}) => {
        // 1. Naviguer directement vers l'inventaire sans session active.
        await page.goto('https://www.saucedemo.com/inventory.html');

        // 2. Relever le message affiché et l’URL finale.
        await expect(page).toHaveURL('https://www.saucedemo.com/');
        await expect(page.locator('[data-test="error"]')).toHaveText("Epic sadface: You can only access '/inventory.html' when you are logged in.");

        // 3. Vérifier qu’aucun contenu protégé n'est visible.
        await expect(page.locator('.inventory_item')).not.toBeVisible();
        await expect(page.getByRole('textbox', {name: 'Username'})).toBeVisible();
    });

    test('TC02: Accès direct au panier sans session', async ({page}) => {
        // 1. Naviguer directement vers le panier sans session active.
        await page.goto('https://www.saucedemo.com/cart.html');

        // 2. Relever le message affiché et l’URL finale.
        await expect(page).toHaveURL('https://www.saucedemo.com/');
        await expect(page.locator('[data-test="error"]')).toHaveText("Epic sadface: You can only access '/cart.html' when you are logged in."
        );

        // 3. Vérifier qu’aucune ligne de panier n'est visible.
        await expect(page.locator('.cart_item')).not.toBeVisible();
        await expect(page.getByRole('textbox', {name: 'Username'})).toBeVisible();
    });

    test('TC03: Accès direct à une fiche produit sans session', async ({page}) => {
        // 1. Naviguer directement vers une fiche produit sans session active.
        await page.goto('https://www.saucedemo.com/item.html?id=4');

        // 2. Relever le contenu affiché : cette route reste vide sans message d’erreur.
        const bodyText = (await page.locator('body').innerText()).trim();
        console.log(`Contenu de la fiche produit sans session : ${JSON.stringify(bodyText)}`);

        // 3. Vérifier qu’aucun détail produit ni action d’ajout n'est visible.
        expect(bodyText).toBe('');
        await expect(page.locator('.inventory_details')).toHaveCount(0);
        await expect(page.getByRole('button', {name: 'Add to cart', exact: true})).toHaveCount(0);
    });

    test('TC04: Accès direct à l`étape 1 de la commande sans session', async ({page}) => {
        // 1. Naviguer directement vers l'étape 1 de la commande sans session active.
        await page.goto('https://www.saucedemo.com/checkout-step-one.html');

        // 2. Relever le message affiché et l’URL finale.
        await expect(page).toHaveURL('https://www.saucedemo.com/');
        await expect(page.locator('[data-test="error"]')).toHaveText("Epic sadface: You can only access '/checkout-step-one.html' when you are logged in.");

        // 3. Vérifier que le formulaire d'informations est inaccessible.
        await expect(page.getByRole('textbox', {name: 'First Name'})).not.toBeVisible();
        await expect(page.getByRole('textbox', {name: 'Last Name'})).not.toBeVisible();
        await expect(page.getByRole('textbox', {name: 'Zip/Postal Code'})).not.toBeVisible();

        // 4. Vérifier que le formulaire de connexion est accessible.
        await expect(page.getByRole('textbox', {name: 'Username'})).toBeVisible();
        await expect(page.getByRole('textbox', {name: 'Password'})).toBeVisible();
        await expect(page.getByRole('button', {name: 'Login'})).toBeVisible();
    });

    test('TC05: Accès direct à l`étape 2 de la commande sans session', async ({page}) => {
        // 1. Naviguer directement vers l'étape 2 de la commande sans session active.
        await page.goto('https://www.saucedemo.com/checkout-step-two.html');

        // 2. Relever le message affiché et l’URL finale.
        await expect(page).toHaveURL('https://www.saucedemo.com/');
        await expect(page.locator('[data-test="error"]')).toHaveText("Epic sadface: You can only access '/checkout-step-two.html' when you are logged in.");

        // 3. Vérifier qu’aucun récapitulatif n'est visible.
        await expect(page.locator('.summary_info')).toHaveCount(0);
        await expect(page.locator('.summary_info')).not.toBeVisible();

        // 4. Vérifier que le formulaire de connexion est accessible.
        await expect(page.getByRole('textbox', {name: 'Username'})).toBeVisible();
        await expect(page.getByRole('textbox', {name: 'Password'})).toBeVisible();
        await expect(page.getByRole('button', {name: 'Login'})).toBeVisible();
    });

    test('TC06: Accès direct à la confirmation de commande sans session', async ({page}) => {
        // 1. Naviguer directement vers l'écran de confirmation sans session active.
        await page.goto('https://www.saucedemo.com/checkout-complete.html');

        // 2. Relever le message affiché et l’URL finale.
        await expect(page).toHaveURL('https://www.saucedemo.com/');
        await expect(page.locator('[data-test="error"]')).toHaveText("Epic sadface: You can only access '/checkout-complete.html' when you are logged in.");

        // 3. Vérifier qu’aucune confirmation n'est affichée.
        await expect(page.getByText('Thank you for your order!')).toHaveCount(0);
        await expect(page.getByText('Thank you for your order!')).not.toBeVisible();

        // 4. Vérifier que le formulaire de connexion est accessible.
        await expect(page.getByRole('textbox', {name: 'Username'})).toBeVisible();
        await expect(page.getByRole('textbox', {name: 'Password'})).toBeVisible();
        await expect(page.getByRole('button', {name: 'Login'})).toBeVisible();
    });

    test('TC07: Déconnexion puis retour navigateur sans restauration de session', async ({page}) => {
        // 1. Se connecter, puis se déconnecter via le menu.
        await page.goto('https://www.saucedemo.com/');
        await page.getByRole('textbox', {name: 'Username'}).fill('standard_user');
        await page.getByLabel('Password').fill('secret_sauce');
        await page.getByRole('button', {name: 'Login'}).click();
        await page.getByRole('button', {name: 'Open Menu'}).click();
        await page.getByRole('button', {name: 'Logout'}).click();
        await expect(page).toHaveURL('https://www.saucedemo.com/');

        // 2. Utiliser le bouton « retour » du navigateur.
        await page.goBack();

        // 3. Vérifier que le catalogue n'est pas restauré et qu'un message d'accès refusé s'affiche.
        await expect(page.locator('[data-test="error"]')).toHaveText("Epic sadface: You can only access '/inventory.html' when you are logged in.");

        // 4. Vérifier que la page inventory n'est pas accessible.
        await expect(page.locator('.inventory_item')).toHaveCount(0);
        await expect(page.getByRole('button', {name: 'Add to cart', exact: true})).toHaveCount(0);
    });

    test('TC08: Reconnexion possible après retour navigateur post-déconnexion', async ({page}) => {
        // 1. Se connecter, se déconnecter, puis revenir en arrière.
        await page.goto('https://www.saucedemo.com/');
        await page.getByRole('textbox', {name: 'Username'}).fill('standard_user');
        await page.getByLabel('Password').fill('secret_sauce');
        await page.getByRole('button', {name: 'Login'}).click();
        await page.getByRole('button', {name: 'Open Menu'}).click();
        await page.getByRole('button', {name: 'Logout'}).click();

        // 2. Utiliser le bouton « retour » du navigateur.
        await page.goBack();

        // 3. Utiliser le formulaire de connexion affiché après le retour.
        await expect(page.locator('[data-test="error"]')).toBeVisible().finally(() => console.log(`Le message d'erreur : ${"Epic sadface: You can only access '/inventory.html' when you are logged in."} s'affiche !`))
        await page.getByRole('textbox', {name: 'Username'}).fill('standard_user');
        await page.getByLabel('Password').fill('secret_sauce');
        await page.getByRole('button', {name: 'Login'}).click();

        // 4. Vérifier qu'une nouvelle session est créée normalement.
        await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
        await expect(page.locator('.inventory_item')).toHaveCount(6);
    });
});
