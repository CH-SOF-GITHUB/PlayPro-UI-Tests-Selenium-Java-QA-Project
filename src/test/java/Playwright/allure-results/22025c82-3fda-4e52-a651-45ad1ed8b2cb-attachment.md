# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: SwagLabs\Cart-Persistence\SL-12.spec.ts >> Plusieurs articles et persistance du panier >> TC01: Ajout de trois produits depuis la grille et un depuis sa fiche — badge à 4
- Location: tests\SwagLabs\Cart-Persistence\SL-12.spec.ts:22:5

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: locator('data-test="inventory-item-name"').filter({ hasText: 'Test.allTheThings() T-Shirt (Red)' })
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" locator('data-test="inventory-item-name"').filter({ hasText: 'Test.allTheThings() T-Shirt (Red)' }) with timeout 5000ms
  - waiting for locator('data-test="inventory-item-name"').filter({ hasText: 'Test.allTheThings() T-Shirt (Red)' })

```

```yaml
- banner:
  - button "Open Menu"
  - img "Open Menu"
  - text: Swag Labs
  - button "Cart, 4 items": "4"
  - text: Products Name (A to Z)
  - combobox "Sort products":
    - option "Name (A to Z)" [selected]
    - option "Name (Z to A)"
    - option "Price (low to high)"
    - option "Price (high to low)"
- main:
  - button "View details for Sauce Labs Backpack":
    - img "Sauce Labs Backpack"
  - button "View details for Sauce Labs Backpack": Sauce Labs Backpack
  - text: carry.allTheThings() with the sleek, streamlined Sly Pack that melds uncompromising style with unequaled laptop and tablet protection. $29.99
  - button "Remove"
  - button "View details for Sauce Labs Bike Light":
    - img "Sauce Labs Bike Light"
  - button "View details for Sauce Labs Bike Light": Sauce Labs Bike Light
  - text: A red light isn't the desired state in testing but it sure helps when riding your bike at night. Water-resistant with 3 lighting modes, 1 AAA battery included. $9.99
  - button "Remove"
  - button "View details for Sauce Labs Bolt T-Shirt":
    - img "Sauce Labs Bolt T-Shirt"
  - button "View details for Sauce Labs Bolt T-Shirt": Sauce Labs Bolt T-Shirt
  - text: Get your testing superhero on with the Sauce Labs bolt T-shirt. From American Apparel, 100% ringspun combed cotton, heather gray with red bolt. $15.99
  - button "Remove"
  - button "View details for Sauce Labs Fleece Jacket":
    - img "Sauce Labs Fleece Jacket"
  - button "View details for Sauce Labs Fleece Jacket": Sauce Labs Fleece Jacket
  - text: It's not every day that you come across a midweight quarter-zip fleece jacket capable of handling everything from a relaxing day outdoors to a busy day at the office. $49.99
  - button "Remove"
  - button "View details for Sauce Labs Onesie":
    - img "Sauce Labs Onesie"
  - button "View details for Sauce Labs Onesie": Sauce Labs Onesie
  - text: Rib snap infant onesie for the junior automation engineer in development. Reinforced 3-snap bottom closure, two-needle hemmed sleeved and bottom won't unravel. $7.99
  - button "Add to cart"
  - button "View details for Test.allTheThings() T-Shirt (Red)":
    - img "Test.allTheThings() T-Shirt (Red)"
  - button "View details for Test.allTheThings() T-Shirt (Red)": Test.allTheThings() T-Shirt (Red)
  - text: This classic Sauce Labs t-shirt is perfect to wear when cozying up to your keyboard to automate a few tests. Super-soft and comfy ringspun combed cotton. $15.99
  - button "Add to cart"
- contentinfo:
  - list:
    - listitem:
      - link "X":
        - /url: https://x.com/saucelabs
    - listitem:
      - link "Facebook":
        - /url: https://www.facebook.com/saucelabs
    - listitem:
      - link "LinkedIn":
        - /url: https://www.linkedin.com/company/sauce-labs/
  - text: © 2026 Sauce Labs. All Rights Reserved. Terms of Service | Privacy Policy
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
  36 |         // 2. Cliquer sur un produit qui existe dans la catalogue
  37 |         const prodLink = page.locator('data-test="inventory-item-name"').filter({hasText: 'Test.allTheThings() T-Shirt (Red)'});
> 38 |         await expect(prodLink).toBeVisible();
     |                                ^ Error: expect(locator).toBeVisible() failed
  39 |         await expect(prodLink).toHaveCount(1);
  40 |         await prodLink.click();
  41 | 
  42 |         // 3. Vérifier la navigation vers la fiche du produit correspond
  43 |         await expect(page).toHaveURL('https://www.saucedemo.com/inventory-item.html?id=3');
  44 | 
  45 |         // 4. Ajouter le produit depuis sa fiche
  46 |         const detailsProdBtn = page.locator('[data-test="inventory-item"]').locator('.btn_inventory');
  47 |         await expect(detailsProdBtn).toHaveText('Add to cart');
  48 |         await expect(detailsProdBtn).toHaveCount(1);
  49 |         await expect(detailsProdBtn).toBeVisible();
  50 | 
  51 |         await detailsProdBtn.click();
  52 | 
  53 |         await expect(detailsProdBtn).toHaveText('Remove');
  54 | 
  55 |         // 5. Vérifier que le badge du panier est visible et indique exactement trois articles (`3`), sans doublon.
  56 |         await expect(page.locator(CART_BADGE)).toHaveText("3");
  57 |         await expect(page.locator(CART_LINK)).toHaveText("Cart, 3 items");
  58 |     });
  59 | 
  60 |     //test('TC02: Persistance après rechargement et navigations, puis retrait d\'un article', async ({page}) => {
  61 |         // Prérequis : le panier contient quatre articles (issus des étapes 1 et 2 du plan).
  62 |         //
  63 |         // 3. Recharger la page et vérifier que le badge indique toujours `4` ; naviguer
  64 |         //    vers la fiche d'un produit puis revenir au catalogue et vérifier que le
  65 |         //    badge est inchangé ; ouvrir le panier depuis le lien de l'en-tête et vérifier
  66 |         //    que les quatre articles y sont listés, puis revenir au catalogue.
  67 |         // 4. Retirer un seul article (le produit visé) et vérifier que le badge est
  68 |         //    décrémenté à `3` et que le contenu restant du panier contient bien les trois
  69 |         //    autres produits attendus, sans article fantôme.
  70 |         //
  71 |         // Résultat attendu : le nombre d'articles et le contenu du panier persistent à
  72 |         // travers le rechargement et les navigations ; le retrait ne concerne que le
  73 |         // produit visé, le badge passe de `4` à `3` et aucun autre article n'est perdu.
  74 |         // TODO
  75 |     //});
  76 | });
  77 | 
```