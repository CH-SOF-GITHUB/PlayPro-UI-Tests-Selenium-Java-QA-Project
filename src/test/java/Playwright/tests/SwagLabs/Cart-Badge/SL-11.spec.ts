// spec: specs/swag-labs-ui-testing.md
// seed: tests/seed.spec.ts
import {expect, test} from '@playwright/test';

const CATALOG_URL = 'https://www.saucedemo.com/inventory.html';
const CART_BADGE = '[data-test="shopping-cart-badge"]';

test.describe('Ajout, retrait et badge du panier', () => {
    test.beforeEach(async ({page}) => {
        // État initial du scénario SL-11 : catalogue affiché, panier vide, sans badge.
        await page.goto('/');
        await page.getByRole('textbox', {name: 'Username'}).fill('standard_user');
        await page.getByLabel('Password').fill('secret_sauce');
        await page.getByRole('button', {name: 'Login'}).click();

        await expect(page).toHaveURL(CATALOG_URL);
        await expect(page.locator(CART_BADGE)).toHaveCount(0);
        await expect(page.locator('[data-test="inventory-item"]').first()).toBeVisible();
    });

    test('TC01: Ajout un produit — badge et bouton synchronisés', async ({page}) => {
        // TODO: implémenter les étapes 1 à 3 du scénario SL-11.

        // 1. Cliquer sur le bouton 'Add to cart' d'un produit
        const card = page.locator('[data-test="inventory-item"]').filter({hasText: 'Sauce Labs Bolt T-Shirt'})
        const addProdBtn = page.locator('.inventory_item')
            .filter({hasText: 'Sauce Labs Bolt T-Shirt'})
            .locator('.btn_inventory');

        await expect(addProdBtn).toBeVisible();
        await expect(addProdBtn).toHaveCount(1);

        await addProdBtn.click();

        // 2. Vérifier que le bouton se change en 'Remove'
        await expect(addProdBtn).toHaveText('Remove');

        // 3. Vérifier que le panier badge se compte 1 produit
        await expect(page.locator(CART_BADGE)).toHaveCount(1);
        expect(parseInt(await page.locator(CART_BADGE).innerText())).toBe(1);
    });
});


/*
         * Description du cas de test (implémentation volontairement laissée vide — TODO).
         *
         * Étapes :
         * 1. Ajouter un produit depuis la grille du catalogue (bouton `Add to cart` du produit)
         *    et observer le badge du panier ainsi que l’état du bouton du produit.
         * 2. Retirer le produit (bouton `Remove` du même produit) et observer à nouveau
         *    le badge et l’état du bouton.
         * 3. Ajouter de nouveau le même produit.
         *
         * Résultat attendu :
         * - Le badge apparaît avec la valeur `1` après l'ajout, disparaît après le retrait,
         *   puis réapparaît avec la valeur `1` après le réajout.
         * - Le bouton bascule entre `Add to cart` et `Remove` à chaque action,
         *   sans ajout en double (le badge reste à `1`).
         * - Échec si le badge ne reflète pas le nombre d'articles ou si le bouton ne change pas d’état.
         */