// spec: specs/swag-labs-ui-testing.md
// seed: tests/seed.spec.ts
import {expect, test} from '@playwright/test';
import products from '../Product-Data/products.json';

const CATALOG_URL = 'https://www.saucedemo.com/inventory.html';
const CART_BADGE = '[data-test="shopping-cart-badge"]';
const CART_LINK = '[data-test="shopping-cart-link"]';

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
        //const card = page.locator('[data-test="inventory-item"]').filter({hasText: 'Sauce Labs Bolt T-Shirt'})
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

    test("TC02: Aprés Ajout d'un produit, retirer le produit et observer à nouveau le badge et le bouton", async ({page}) => {
        // TODO: implémenter les étapes 1 à 7 du scénario SL-11.
        // 1. Cliquer sur le bouton 'Add to cart' d'un produit
        const addProdBtn = page.locator('[data-test="inventory-item"]')
            .filter({hasText: 'Test.allTheThings() T-Shirt (Red)'})
            .locator('.btn_inventory');

        await expect(addProdBtn).toBeVisible();
        await expect(addProdBtn).toHaveCount(1);

        await addProdBtn.click();

        // 2. Vérifier que le bouton se change en 'Remove'
        await expect(addProdBtn).toHaveText('Remove');

        // 3. Vérifier que le panier badge se compte 1 produit
        await expect(page.locator(CART_BADGE)).toHaveCount(1);
        expect(parseInt(await page.locator(CART_BADGE).innerText())).toBe(1);

        // 4. Retirer le produit en cliquant sur le bouton 'Remove'
        await addProdBtn.click();

        // 5. Vérifier que le Texte du bouton se change à 'Add to cart'
        await expect(addProdBtn).toHaveText('Add to cart');

        // 6. Vérifier que le panier badge est vide et aucun produit existe dans le panier
        await expect(page.locator(CART_BADGE)).toHaveCount(0);
        await expect(page.locator(CART_BADGE)).not.toBeVisible();

        await expect(page.locator(CART_LINK)).toHaveCount(1);
        await expect(page.locator(CART_LINK)).toBeVisible();

        await expect(page.locator(CART_LINK)).toHaveAttribute('aria-label', 'Cart, empty');

        // 7. Afficher le message en expliquant que le panier est vide
        const emptyCartMsg = await page.locator(CART_LINK).getAttribute('aria-label');
        console.log("Message cart is empty by attribute : ", emptyCartMsg);
    });

    test('TC03: Ajouter de nouveau le même produit', async ({page}) => {
        // TODO: implémenter les étapes 1 à  du scénario SL-11.
        // 1. Ajouter un produit, cliquer sur le bouton 'Add to cart'
        const addProdBtn = page.locator('[data-test="inventory-item"]')
            .filter({hasText: 'Test.allTheThings() T-Shirt (Red)'})
            .locator('.btn_inventory');

        await expect(addProdBtn).toBeVisible();
        await expect(addProdBtn).toHaveCount(1);

        await addProdBtn.click();

        // 2. Vérifier que le bouton se change en 'Remove'
        await expect(addProdBtn).toHaveText('Remove');

        // 3. Vérifier que le panier badge se compte 1 produit
        await expect(page.locator(CART_BADGE)).toHaveCount(1);
        expect(parseInt(await page.locator(CART_BADGE).innerText())).toBe(1);

        // 4. Retirer le produit en cliquant sur le bouton 'Remove'
        await addProdBtn.click();

        // 5. Vérifier que le Texte du bouton se change à 'Add to cart'
        await expect(addProdBtn).toHaveText('Add to cart');

        // 6. Vérifier que le panier badge est vide et aucun produit existe dans le panier
        await expect(page.locator(CART_BADGE)).toHaveCount(0);
        await expect(page.locator(CART_BADGE)).not.toBeVisible();

        await expect(page.locator(CART_LINK)).toHaveCount(1);
        await expect(page.locator(CART_LINK)).toBeVisible();

        await expect(page.locator(CART_LINK)).toHaveAttribute('aria-label', 'Cart, empty');

        // 7. Afficher le message en expliquant que le panier est vide
        const emptyCartMsg = await page.locator(CART_LINK).getAttribute('aria-label');
        console.log("Message cart is empty by attribute : ", emptyCartMsg);

        // 8. Ajouter de nouveau le produit
        await expect(addProdBtn).toBeVisible();
        await expect(addProdBtn).toHaveCount(1);
        await addProdBtn.click();

        // 9. Vérifier que le Texte du bouton se change à 'Remove'
        await expect(addProdBtn).toHaveText('Remove');

        // 10. Vérifier la synchronisation de bouton et de badge
        await expect(page.locator(CART_BADGE)).toHaveCount(1);
        await expect(page.locator(CART_BADGE)).toBeVisible();
        expect(parseInt(await page.locator(CART_BADGE).innerText())).toBe(1);

        await expect(page.locator(CART_LINK)).toHaveCount(1);
        await expect(page.locator(CART_LINK)).toBeVisible();
        await expect(page.locator(CART_LINK)).toHaveAttribute('aria-label', 'Cart, 1 items');

        // 11. Afficher un message en expliquant que le panier se compte 1 produit
        const notEmptyCartMsg = await page.locator(CART_LINK).getAttribute('aria-label');
        console.log("After add again product,message cart is not empty by attribute : ", notEmptyCartMsg);
    });

    test('TC04: Ajout multiple produits en utilisant un fichier json', async ({page}) => {
        // 1. Ajouter multiple produits en cliquant sur le bouton 'Add to cart'
        for (let prod of products) {
            const addProdBtn = page.locator('[data-test="inventory-item"]')
                .filter({hasText: prod.name})
                .locator('.btn_inventory');
            await expect(addProdBtn).toBeVisible();
            await expect(addProdBtn).toHaveCount(1);
            await addProdBtn.click();
            await expect(addProdBtn).toHaveText('Remove');
            console.log("A product with id : ", prod.id, " was added successfully")
        }

        // 2. Vérifier que le badge du panier est rempli par le nombre attendu des produits
        await expect(page.locator(CART_BADGE)).toBeVisible();
        await expect(page.locator(CART_BADGE)).toHaveCount(1);
        expect(parseInt(await page.locator(CART_BADGE).innerText())).toBe(6);

        // 3. Afficher un message en expliquant que le panier se compte le nombre des produits attendu
        const notEmptyCartMsg = await page.locator(CART_LINK).getAttribute('aria-label');
        console.log("After add again product,message cart is not empty by attribute : ", notEmptyCartMsg);
    });
});