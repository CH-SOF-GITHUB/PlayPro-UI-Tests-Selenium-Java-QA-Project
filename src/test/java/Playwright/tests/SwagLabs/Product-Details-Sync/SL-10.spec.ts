// spec: specs/swag-labs-ui-testing.md
// seed: tests/seed.spec.ts
import {expect, test} from '@playwright/test';

const CATALOG_URL = 'https://www.saucedemo.com/inventory.html';
const DETAILS_URL_PATTERN = 'https://www.saucedemo.com/inventory-item.html?id=4';

// Produit de référence de l'exemple (libellés relevés lors de la première exécution).
const SAMPLE_PRODUCT = {
    name: 'Sauce Labs Backpack',
    description: 'carry.allTheThings() with the sleek, streamlined Sly Pack that melds uncompromising style with unequaled laptop and tablet protection.',
    price: '$29.99',
};

test.describe('Fiche produit et synchronisation avec le catalogue', () => {
    test.beforeEach(async ({page}) => {
        // État initial du scénario : catalogue affiché, panier vide.
        await page.goto('/');
        await page.getByRole('textbox', {name: 'Username'}).fill('standard_user');
        await page.getByLabel('Password').fill('secret_sauce');
        await page.getByRole('button', {name: 'Login'}).click();

        await expect(page).toHaveURL(CATALOG_URL);
        await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveCount(0);
    });

    test('TC01: Ouverture par le nom et synchronisation fiche/catalogue', async ({page}) => {
        // 1. Relever les données du produit dans la grille du catalogue.
        const card = page.locator('[data-test="inventory-item"]').filter({hasText: SAMPLE_PRODUCT.name});
        await expect(card).toHaveCount(1);

        const gridName = await card.locator('[data-test="inventory-item-name"]').innerText();
        const gridDescription = await card.locator('[data-test="inventory-item-desc"]').innerText();
        const gridPrice = await card.locator('[data-test="inventory-item-price"]').innerText();

        expect(gridName).toBe(SAMPLE_PRODUCT.name);
        expect(gridDescription).toBe(SAMPLE_PRODUCT.description);
        expect(gridPrice).toBe(SAMPLE_PRODUCT.price);

        // 2. Ouvrir la fiche produit en cliquant sur son nom.
        await card.locator('[data-test="inventory-item-name"]').click();
        await expect(page).toHaveURL(DETAILS_URL_PATTERN);

        // 3. Comparer nom, description et prix de la fiche avec ceux de la grille.
        const details = page.locator('[data-test="inventory-container"]');
        await expect(details.locator('[data-test="inventory-item-name"]')).toHaveText(gridName);
        await expect(details.locator('[data-test="inventory-item-desc"]')).toHaveText(gridDescription);
        await expect(details.locator('[data-test="inventory-item-price"]')).toHaveText(gridPrice);
        await expect(details.getByRole('img', {name: gridName})).toBeVisible();

        // Vérifier la présence du bouton de retour au catalogue.
        await expect(page.locator('[data-test="back-to-products"]')).toBeVisible();

        // 4. Ajouter le produit depuis la fiche et vérifier le badge du panier.
        await details.getByRole('button', {name: 'Add to cart'}).click();
        await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText('1');
        await expect(details.getByRole('button', {name: 'Remove'})).toBeVisible();

        // 5. Revenir au catalogue et vérifier que le bouton du produit affiche `Remove`.
        await page.locator('[data-test="back-to-products"]').click();
        await expect(page).toHaveURL(CATALOG_URL);
        await expect(card.getByRole('button', {name: 'Remove'})).toBeVisible();

        // 6. Retirer le produit depuis la grille et vérifier le badge et l'état du bouton.
        await card.getByRole('button', {name: 'Remove'}).click();
        await expect(page.locator('[data-test="shopping-cart-badge"]')).not.toBeVisible();
        await expect(card.getByRole('button', {name: 'Add to cart'})).toBeVisible();
    });

    /*
     * Cas suivants à implémenter à partir des étapes 1 à 4 du scénario SL-10.
     *
     * test('TC02: Ouverture de la fiche par l’image du produit', async ({page}) => {
     *   // 1. Cliquer sur l'image du produit dans la grille (`[data-test$="-img-link"]`).
     *   // 2. Vérifier l'URL de la fiche et l'égalité nom / description / prix avec la grille.
     * });
     *
     * test('TC03: Retrait du produit depuis la fiche produit', async ({page}) => {
     *   // 1. Ouvrir la fiche et ajouter le produit (bouton `Add to cart`).
     *   // 2. Cliquer sur `Remove` depuis la fiche.
     *   // 3. Vérifier la disparition du badge et le retour du bouton à `Add to cart` sur les deux écrans.
     * });
     */
});
