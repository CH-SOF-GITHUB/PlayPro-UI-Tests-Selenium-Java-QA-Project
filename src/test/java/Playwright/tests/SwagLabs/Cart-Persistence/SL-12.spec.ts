// spec: specs/swag-labs-ui-testing.md
// seed: tests/seed.spec.ts
import {expect, test} from '@playwright/test';
import products from '../Product-Data/products.json';

const CATALOG_URL = 'https://www.saucedemo.com/inventory.html';
const CART_BADGE = '[data-test="shopping-cart-badge"]';
const CART_LINK = '[data-test="shopping-cart-link"]';

test.describe('Plusieurs articles et persistance du panier', () => {
    test.beforeEach(async ({page}) => {
        // État initial du scénario SL-12 : catalogue affiché, panier vide, sans badge.
        await page.goto('/');
        await page.getByRole('textbox', {name: 'Username'}).fill('standard_user');
        await page.getByLabel('Password').fill('secret_sauce');
        await page.getByRole('button', {name: 'Login'}).click();

        await expect(page).toHaveURL(CATALOG_URL);
        await expect(page.locator(CART_BADGE)).toHaveCount(0);
        await expect(page.locator(CART_LINK)).toHaveCount(1);
    });

    test('TC01: Ajout de trois produits depuis la grille et un depuis sa fiche — badge à 4', async ({page}) => {
        // 1. Ajouter deux produits en cliquant sur le bouton 'Add to cart'
        for (let i = 0; i < products.length; i++) {
            if (i == 3) {
                break;
            }
            const addProdBtn = page.locator('[data-test="inventory-item"]')
                .filter({hasText: products[i].name})
                .locator('.btn_inventory');
            await expect(addProdBtn).toBeVisible();
            await expect(addProdBtn).toHaveCount(1);
            await addProdBtn.click();
            await expect(addProdBtn).toHaveText('Remove');
            console.log("A product with id : ", products[i].id, " was added successfully")
        }
        expect(parseInt(await page.locator(CART_BADGE).innerText())).toBe(3);
        await expect(page.locator(CART_LINK)).toHaveAttribute('aria-label', 'Cart, 3 items');

        // 2. Cliquer sur un produit qui existe dans le catalogue
        const prodLink = page.locator('[data-test="inventory-item-name"]').filter({hasText: 'Test.allTheThings() T-Shirt (Red)'});
        await expect(prodLink).toBeVisible();
        await expect(prodLink).toHaveCount(1);
        await prodLink.click();

        // 3. Vérifier la navigation vers la fiche du produit correspond
        await expect(page).toHaveURL('https://www.saucedemo.com/inventory-item.html?id=3');

        // 4. Ajouter le produit depuis sa fiche
        const detailsProdBtn = page.locator('[data-test="inventory-item"]').locator('.btn_inventory');
        await expect(detailsProdBtn).toHaveText('Add to cart');
        await expect(detailsProdBtn).toHaveCount(1);
        await expect(detailsProdBtn).toBeVisible();

        // 5. Vérifier que le texte du button est 'Add to cart'
        await detailsProdBtn.click();
        console.log("A product 'Test.allTheThings() T-Shirt (Red)' was added successfully")

        // 6. Vérifier que le texte du button se change à 'Remove'
        await expect(detailsProdBtn).toHaveText('Remove');

        // 7. Vérifier que le badge du panier est visible et indique exactement trois articles (`4`), sans doublon.
        expect(parseInt(await page.locator(CART_BADGE).innerText())).toBe(4);
        await expect(page.locator(CART_LINK)).toHaveAttribute('aria-label', 'Cart, 4 items');
    });

    test('TC02: Persistance après rechargement', async ({page}) => {
        // 1. Ajouter deux produits en cliquant sur le bouton 'Add to cart'
        for (let i = 0; i < products.length; i++) {
            if (i == 3) {
                break;
            }
            const addProdBtn = page.locator('[data-test="inventory-item"]')
                .filter({hasText: products[i].name})
                .locator('.btn_inventory');
            await expect(addProdBtn).toBeVisible();
            await expect(addProdBtn).toHaveCount(1);
            await addProdBtn.click();
            await expect(addProdBtn).toHaveText('Remove');
            console.log("A product with id : ", products[i].id, " was added successfully")
        }

        // 2. Cliquer sur un produit qui existe dans le catalogue
        const prodLink = page.locator('[data-test="inventory-item-name"]').filter({hasText: 'Test.allTheThings() T-Shirt (Red)'});
        await expect(prodLink).toBeVisible();
        await expect(prodLink).toHaveCount(1);
        await prodLink.click();

        // 3. Vérifier la navigation vers la fiche du produit correspond
        await expect(page).toHaveURL('https://www.saucedemo.com/inventory-item.html?id=3');

        // 4. Ajouter le produit depuis sa fiche
        const detailsProdBtn = page.locator('[data-test="inventory-item"]').locator('.btn_inventory');
        await expect(detailsProdBtn).toHaveText('Add to cart');
        await expect(detailsProdBtn).toHaveCount(1);
        await expect(detailsProdBtn).toBeVisible();

        await detailsProdBtn.click();
        console.log("A product 'Test.allTheThings() T-Shirt (Red)' was added successfully");

        expect(parseInt(await page.locator(CART_BADGE).innerText())).toBe(4);
        await expect(page.locator(CART_LINK)).toHaveAttribute('aria-label', 'Cart, 4 items');

        // 6. Retourner vers la catalogue page
        await page.getByRole('button', {name: 'Back to products'}).click();

        // 7. Recharger la page de la catalogue (l'inventaire)
        await page.reload();

        // 8. Vérifier que le nombre d'articles et le contenu du panier persistent à travers le rechargement
        await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
        await expect(page.locator(CART_BADGE)).toHaveCount(1);
        await expect(page.locator(CART_BADGE)).toBeVisible();
        expect(parseInt(await page.locator(CART_BADGE).innerText())).toBe(4);
        await expect(page.locator(CART_LINK)).toHaveCount(1);
        await expect(page.locator(CART_LINK)).toBeVisible();
        await expect(page.locator(CART_LINK)).toHaveAttribute('aria-label', 'Cart, 4 items');
    });

    test('TC03: Persistance aprés rechargement et navigations, puis retrait d\'un article', async ({page}) => {
        // Prérequis : le panier contient quatre articles (issus des étapes 1 et 2 du plan).

        // 1. Ajouter trois produits depuis la grille en cliquant sur le bouton 'Add to cart'
        for (let i = 0; i < products.length; i++) {
            if (i == 3) {
                break;
            }
            const addProdBtn = page.locator('[data-test="inventory-item"]')
                .filter({hasText: products[i].name})
                .locator('.btn_inventory');
            await expect(addProdBtn).toBeVisible();
            await expect(addProdBtn).toHaveCount(1);
            await addProdBtn.click();
            await expect(addProdBtn).toHaveText('Remove');
            console.log('A product with id : ', products[i].id, ' was added successfully');
        }
        expect(parseInt(await page.locator(CART_BADGE).innerText())).toBe(3);

        // 2. Ouvrir la fiche d'un quatriéme produit et l'ajouter depuis sa fiche
        const prodLink = page.locator('[data-test="inventory-item-name"]').filter({hasText: 'Test.allTheThings() T-Shirt (Red)'});
        await expect(prodLink).toBeVisible();
        await expect(prodLink).toHaveCount(1);
        await prodLink.click();
        await expect(page).toHaveURL('https://www.saucedemo.com/inventory-item.html?id=3');

        const detailsProdBtn = page.locator('[data-test="inventory-item"]').locator('.btn_inventory');
        await expect(detailsProdBtn).toHaveText('Add to cart');
        await expect(detailsProdBtn).toBeVisible();
        await detailsProdBtn.click();
        await expect(detailsProdBtn).toHaveText('Remove');
        console.log("A product 'Test.allTheThings() T-Shirt (Red)' was added successfully");

        expect(parseInt(await page.locator(CART_BADGE).innerText())).toBe(4);
        await expect(page.locator(CART_LINK)).toHaveAttribute('aria-label', 'Cart, 4 items');

        // 3. Recharger la page et vérifier que le badge indique toujours `4`
        await page.getByRole('button', {name: 'Back to products'}).click();
        await expect(page).toHaveURL(CATALOG_URL);
        await page.reload();
        await expect(page.locator(CART_BADGE)).toHaveCount(1);
        await expect(page.locator(CART_BADGE)).toBeVisible();
        expect(parseInt(await page.locator(CART_BADGE).innerText())).toBe(4);
        await expect(page.locator(CART_LINK)).toHaveAttribute('aria-label', 'Cart, 4 items');

        // 4. Naviguer vers la fiche d'un produit puis revenir au catalogue, badge inchangé
        const ficheProdLink = page.locator('[data-test="inventory-item-name"]').filter({hasText: products[0].name});
        await expect(ficheProdLink).toBeVisible();
        await ficheProdLink.click();
        await expect(page).toHaveURL('https://www.saucedemo.com/inventory-item.html?id=' + products[0].id);
        await expect(page.locator(CART_BADGE)).toHaveText('4');

        await page.getByRole('button', {name: 'Back to products'}).click();
        await expect(page).toHaveURL(CATALOG_URL);
        await expect(page.locator(CART_BADGE)).toHaveText('4');

        // 5. Ouvrir le panier et vérifier que les quatre articles y sont listés, puis revenir au catalogue
        await page.locator(CART_LINK).click();
        await expect(page).toHaveURL('https://www.saucedemo.com/cart.html');
        const cartItems = page.locator('[data-test="inventory-item"]');
        await expect(cartItems).toHaveCount(4);
        for (let i = 0; i < 3; i++) {
            await expect(page.locator('[data-test="inventory-item-name"]').filter({hasText: products[i].name})).toHaveCount(1);
        }
        await expect(page.locator('[data-test="inventory-item-name"]').filter({hasText: 'Test.allTheThings() T-Shirt (Red)'})).toHaveCount(1);

        await page.getByRole('button', {name: 'Continue Shopping'}).click();
        await expect(page).toHaveURL(CATALOG_URL);

        // 6. Retirer un seul article (le produit visé) depuis la grille du catalogue
        const removeProdBtn = page.locator('[data-test="inventory-item"]')
            .filter({hasText: products[0].name})
            .locator('.btn_inventory');
        await expect(removeProdBtn).toHaveText('Remove');
        await removeProdBtn.click();
        await expect(removeProdBtn).toHaveText('Add to cart');

        // 7. Vérifier que le badge est décrementé à `3` et que le contenu restant est correct
        await expect(page.locator(CART_BADGE)).toHaveText('3');
        await expect(page.locator(CART_LINK)).toHaveAttribute('aria-label', 'Cart, 3 items');

        await page.locator(CART_LINK).click();
        await expect(page).toHaveURL('https://www.saucedemo.com/cart.html');
        await expect(page.locator('[data-test="inventory-item"]')).toHaveCount(3);
       });
});