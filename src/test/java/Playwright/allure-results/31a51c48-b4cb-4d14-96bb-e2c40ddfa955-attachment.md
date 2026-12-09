# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: SwagLabs\Cart-Persistence\SL-12.spec.ts >> Plusieurs articles et persistance du panier >> TC01: Ajout de trois produits depuis la grille et un depuis sa fiche — badge à 4
- Location: tests\SwagLabs\Cart-Persistence\SL-12.spec.ts:23:5

# Error details

```
Error: expect(locator).toHaveAttribute() failed

Locator:  locator('[data-test="shopping-cart-link"]')
Expected: have attribute
Received: attribute not present
Timeout:  5000ms

Call log:
  - Expect "toHaveAttribute" locator('[data-test="shopping-cart-link"]') with timeout 5000ms
  - waiting for locator('[data-test="shopping-cart-link"]')
    14 × locator resolved to <a role="button" class="shopping_cart_link" aria-label="Cart, 4 items" data-test="shopping-cart-link">…</a>
       - unexpected value "attribute not present"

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
  5  | 
  6  | const CATALOG_URL = 'https://www.saucedemo.com/inventory.html';
  7  | const CART_BADGE = '[data-test="shopping-cart-badge"]';
  8  | const CART_LINK = '[data-test="shopping-cart-link"]';
  9  | 
  10 | test.describe('Plusieurs articles et persistance du panier', () => {
  11 |     test.beforeEach(async ({page}) => {
  12 |         // État initial du scénario SL-12 : catalogue affiché, panier vide, sans badge.
  13 |         await page.goto('/');
  14 |         await page.getByRole('textbox', {name: 'Username'}).fill('standard_user');
  15 |         await page.getByLabel('Password').fill('secret_sauce');
  16 |         await page.getByRole('button', {name: 'Login'}).click();
  17 | 
  18 |         await expect(page).toHaveURL(CATALOG_URL);
  19 |         await expect(page.locator(CART_BADGE)).toHaveCount(0);
  20 |         await expect(page.locator(CART_LINK)).toHaveCount(1);
  21 |     });
  22 | 
  23 |     test('TC01: Ajout de trois produits depuis la grille et un depuis sa fiche — badge à 4', async ({page}) => {
  24 |         // 1. Ajouter deux produits en cliquant sur le bouton 'Add to cart'
  25 |         for (let i = 0; i < products.length; i++) {
  26 |             if (i == 3) {
  27 |                 break;
  28 |             }
  29 |             const addProdBtn = page.locator('[data-test="inventory-item"]')
  30 |                 .filter({hasText: products[i].name})
  31 |                 .locator('.btn_inventory');
  32 |             await expect(addProdBtn).toBeVisible();
  33 |             await expect(addProdBtn).toHaveCount(1);
  34 |             await addProdBtn.click();
  35 |             await expect(addProdBtn).toHaveText('Remove');
  36 |             console.log("A product with id : ", products[i].id, " was added successfully")
  37 |         }
  38 |         expect(parseInt(await page.locator(CART_BADGE).innerText())).toBe(3);
  39 |         await expect(page.locator(CART_LINK)).toHaveAttribute('aria-label', 'Cart, 3 items');
  40 | 
  41 |         // 2. Cliquer sur un produit qui existe dans le catalogue
  42 |         const prodLink = page.locator('[data-test="inventory-item-name"]').filter({hasText: 'Test.allTheThings() T-Shirt (Red)'});
  43 |         await expect(prodLink).toBeVisible();
  44 |         await expect(prodLink).toHaveCount(1);
  45 |         await prodLink.click();
  46 | 
  47 |         // 3. Vérifier la navigation vers la fiche du produit correspond
  48 |         await expect(page).toHaveURL('https://www.saucedemo.com/inventory-item.html?id=3');
  49 | 
  50 |         // 4. Ajouter le produit depuis sa fiche
  51 |         const detailsProdBtn = page.locator('[data-test="inventory-item"]').locator('.btn_inventory');
  52 |         await expect(detailsProdBtn).toHaveText('Add to cart');
  53 |         await expect(detailsProdBtn).toHaveCount(1);
  54 |         await expect(detailsProdBtn).toBeVisible();
  55 | 
  56 |         // 5. Vérifier que le texte du button est 'Add to cart'
  57 |         await detailsProdBtn.click();
  58 | 
  59 |         // 6. Vérifier que le texte du button se change à 'Remove'
  60 |         await expect(detailsProdBtn).toHaveText('Remove');
  61 | 
  62 |         // 5. Vérifier que le badge du panier est visible et indique exactement trois articles (`4`), sans doublon.
  63 |         expect(parseInt(await page.locator(CART_BADGE).innerText())).toBe(4);
> 64 |         await expect(page.locator(CART_LINK)).toHaveAttribute("Cart, 4 items");
     |                                               ^ Error: expect(locator).toHaveAttribute() failed
  65 |     });
  66 | 
  67 |     //test('TC02: Persistance après rechargement et navigations, puis retrait d\'un article', async ({page}) => {
  68 |     // Prérequis : le panier contient quatre articles (issus des étapes 1 et 2 du plan).
  69 |     //
  70 |     // 3. Recharger la page et vérifier que le badge indique toujours `4` ; naviguer
  71 |     //    vers la fiche d'un produit puis revenir au catalogue et vérifier que le
  72 |     //    badge est inchangé ; ouvrir le panier depuis le lien de l'en-tête et vérifier
  73 |     //    que les quatre articles y sont listés, puis revenir au catalogue.
  74 |     // 4. Retirer un seul article (le produit visé) et vérifier que le badge est
  75 |     //    décrémenté à `3` et que le contenu restant du panier contient bien les trois
  76 |     //    autres produits attendus, sans article fantôme.
  77 |     //
  78 |     // Résultat attendu : le nombre d'articles et le contenu du panier persistent à
  79 |     // travers le rechargement et les navigations ; le retrait ne concerne que le
  80 |     // produit visé, le badge passe de `4` à `3` et aucun autre article n'est perdu.
  81 |     // TODO
  82 |     //});
  83 | });
  84 | 
```