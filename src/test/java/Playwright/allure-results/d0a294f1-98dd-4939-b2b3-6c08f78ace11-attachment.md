# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: SwagLabs\Cart-Persistence\SL-12.spec.ts >> Plusieurs articles et persistance du panier >> TC01: Ajout de trois produits depuis la grille et un depuis sa fiche — badge à 4
- Location: tests\SwagLabs\Cart-Persistence\SL-12.spec.ts:22:5

# Error details

```
Error: expect(locator).toHaveText(expected) failed

Locator:  locator('[data-test="shopping-cart-link"]')
Expected: "Cart, 4 items"
Received: "4"
Timeout:  5000ms

Call log:
  - Expect "toHaveText" locator('[data-test="shopping-cart-link"]') with timeout 5000ms
  - waiting for locator('[data-test="shopping-cart-link"]')
    14 × locator resolved to <a role="button" class="shopping_cart_link" aria-label="Cart, 4 items" data-test="shopping-cart-link">…</a>
       - unexpected value "4"

```

```yaml
- button "Cart, 4 items": "4"
```

# Test source

```ts
  1  | // spec: specs/swag-labs-ui-testing.md
  2  | // seed: tests/seed.spec.ts
  3  | import {expect, test} from '@playwright/test';
  4  | import products from '../Product-Data/products.json';
  5  | const CATALOG_URL = 'https://www.saucedemo.com/inventory.html';
  6  | const CART_BADGE = '[data-test="shopping-cart-badge"]';
  7  | const CART_LINK = '[data-test="shopping-cart-link"]';
  8  | 
  9  | test.describe('Plusieurs articles et persistance du panier', () => {
  10 |     test.beforeEach(async ({page}) => {
  11 |         // État initial du scénario SL-12 : catalogue affiché, panier vide, sans badge.
  12 |         await page.goto('/');
  13 |         await page.getByRole('textbox', {name: 'Username'}).fill('standard_user');
  14 |         await page.getByLabel('Password').fill('secret_sauce');
  15 |         await page.getByRole('button', {name: 'Login'}).click();
  16 | 
  17 |         await expect(page).toHaveURL(CATALOG_URL);
  18 |         await expect(page.locator(CART_BADGE)).toHaveCount(0);
  19 |         await expect(page.locator(CART_LINK)).toHaveCount(1);
  20 |     });
  21 | 
  22 |     test('TC01: Ajout de trois produits depuis la grille et un depuis sa fiche — badge à 4', async ({page}) => {
  23 |         // 1. Ajouter deux produits en cliquant sur le bouton 'Add to cart'
  24 |         for(let i = 0; i < products.length; i++) {
  25 |             const addProdBtn = page.locator('[data-test="inventory-item"]')
  26 |                 .filter({hasText: products[i].name})
  27 |                 .locator('.btn_inventory');
  28 |             await expect(addProdBtn).toBeVisible();
  29 |             await expect(addProdBtn).toHaveCount(1);
  30 |             await addProdBtn.click();
  31 |             await expect(addProdBtn).toHaveText('Remove');
  32 |             console.log("A product with id : ", products[i].id, " was added successfully")
  33 |             if(i == 3)
  34 |                 break;
  35 |         }
  36 |         await expect(page.locator(CART_BADGE)).toHaveText("4");
> 37 |         await expect(page.locator(CART_LINK)).toHaveText("Cart, 4 items");
     |                                               ^ Error: expect(locator).toHaveText(expected) failed
  38 |         // 2. Cliquer sur un produit qui existe dans la catalogue
  39 |         //const prodLink = page.locator('data-test="inventory-item-name"').filter({hasText: 'Test.allTheThings() T-Shirt (Red)'});
  40 |         //await expect(prodLink).toBeVisible();
  41 |         //await expect(prodLink).toHaveCount(1);
  42 |         //await prodLink.click();
  43 | 
  44 |         // 3. Vérifier la navigation vers la fiche du produit correspond
  45 |         //await expect(page).toHaveURL('https://www.saucedemo.com/inventory-item.html?id=3');
  46 | 
  47 |         // 4. Ajouter le produit depuis sa fiche
  48 |         //const detailsProdBtn = page.locator('[data-test="inventory-item"]').locator('.btn_inventory');
  49 |         //await expect(detailsProdBtn).toHaveText('Add to cart');
  50 |         //await expect(detailsProdBtn).toHaveCount(1);
  51 |         //await expect(detailsProdBtn).toBeVisible();
  52 | 
  53 |         //await detailsProdBtn.click();
  54 | 
  55 |         //await expect(detailsProdBtn).toHaveText('Remove');
  56 | 
  57 |         // 5. Vérifier que le badge du panier est visible et indique exactement trois articles (`3`), sans doublon.
  58 |         //await expect(page.locator(CART_BADGE)).toHaveText("3");
  59 |         //await expect(page.locator(CART_LINK)).toHaveText("Cart, 3 items");
  60 |     });
  61 | 
  62 |     //test('TC02: Persistance après rechargement et navigations, puis retrait d\'un article', async ({page}) => {
  63 |         // Prérequis : le panier contient quatre articles (issus des étapes 1 et 2 du plan).
  64 |         //
  65 |         // 3. Recharger la page et vérifier que le badge indique toujours `4` ; naviguer
  66 |         //    vers la fiche d'un produit puis revenir au catalogue et vérifier que le
  67 |         //    badge est inchangé ; ouvrir le panier depuis le lien de l'en-tête et vérifier
  68 |         //    que les quatre articles y sont listés, puis revenir au catalogue.
  69 |         // 4. Retirer un seul article (le produit visé) et vérifier que le badge est
  70 |         //    décrémenté à `3` et que le contenu restant du panier contient bien les trois
  71 |         //    autres produits attendus, sans article fantôme.
  72 |         //
  73 |         // Résultat attendu : le nombre d'articles et le contenu du panier persistent à
  74 |         // travers le rechargement et les navigations ; le retrait ne concerne que le
  75 |         // produit visé, le badge passe de `4` à `3` et aucun autre article n'est perdu.
  76 |         // TODO
  77 |     //});
  78 | });
  79 | 
```