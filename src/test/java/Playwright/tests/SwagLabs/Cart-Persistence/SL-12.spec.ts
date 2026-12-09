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

    //test('TC03: Persistance après rechargement et navigations, puis retrait d\'un article', async ({page}) => {
    // Prérequis : le panier contient quatre articles (issus des étapes 1 et 2 du plan).
    //
    // 3. Recharger la page et vérifier que le badge indique toujours `4` ; naviguer
    //    vers la fiche d'un produit puis revenir au catalogue et vérifier que le
    //    badge est inchangé ; ouvrir le panier depuis le lien de l'en-tête et vérifier
    //    que les quatre articles y sont listés, puis revenir au catalogue.
    // 4. Retirer un seul article (le produit visé) et vérifier que le badge est
    //    décrémenté à `3` et que le contenu restant du panier contient bien les trois
    //    autres produits attendus, sans article fantôme.
    //
    // Résultat attendu : le nombre d'articles et le contenu du panier persistent à
    // travers le rechargement et les navigations ; le retrait ne concerne que le
    // produit visé, le badge passe de `4` à `3` et aucun autre article n'est perdu.

    //});
});
