// spec: specs/swag-labs-ui-testing.md
// seed: tests/seed.spec.ts
import {expect, test} from '@playwright/test';

test.describe('Fiche produit et synchronisation avec le catalogue', () => {
    test('Ouvrir la fiche produit depuis le catalogue', async ({page}) => {
        // 1. Naviguer vers https://www.saucedemo.com/ (URL du seed).
        await page.goto('https://www.saucedemo.com/');

        // 2. Saisir `standard_user` et `secret_sauce`, puis cliquer sur `Login`.
        await page.getByRole('textbox', {name: 'Username'}).fill('standard_user');
        await page.getByLabel('Password').fill('secret_sauce');
        await page.getByRole('button', {name: 'Login'}).click();

        // 3. Vérifier l'arrivée sur le catalogue : URL d'inventaire et 6 produits affichés.
        await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
        await expect(page.locator('[data-test="inventory-item"]')).toHaveCount(6);

        // 4. Cliquer sur le nom du produit « Sauce Labs Backpack » dans la grille.
        await page.locator('[data-test="item-4-title-link"]').click();

        // 5. Vérifier l'ouverture de la fiche produit : URL, nom, description, prix, image et retour au catalogue.
        await expect(page).toHaveURL(/\/inventory-item\.html\?id=/);
        await expect(page.locator('[data-test="inventory-item-name"]')).toHaveText('Sauce Labs Backpack');
        await expect(page.locator('[data-test="inventory-item-desc"]')).toBeVisible();
        await expect(page.locator('[data-test="inventory-item-price"]')).toHaveText('$29.99');
        await expect(page.locator('[data-test="item-sauce-labs-backpack-img"]')).toBeVisible();
        await expect(page.locator('[data-test="back-to-products"]')).toBeVisible();
    });
});
