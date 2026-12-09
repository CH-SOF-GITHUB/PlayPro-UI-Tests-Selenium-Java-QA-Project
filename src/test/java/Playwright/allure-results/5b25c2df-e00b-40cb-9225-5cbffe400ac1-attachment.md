# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: SwagLabs\Cart-Persistence\SL-12.spec.ts >> Plusieurs articles et persistance du panier >> TC02: Persistance après rechargement
- Location: tests\SwagLabs\Cart-Persistence\SL-12.spec.ts:68:5

# Error details

```
Error: expect(locator).toHaveText(expected) failed

Locator: locator('[data-test="inventory-item"]').locator('.btn_inventory')
Expected: "Add to cart"
Error: strict mode violation: locator('[data-test="inventory-item"]').locator('.btn_inventory') resolved to 6 elements:
    1) <button id="remove-sauce-labs-backpack" name="remove-sauce-labs-backpack" data-test="remove-sauce-labs-backpack" class="btn btn_secondary btn_small btn_inventory ">Remove</button> aka locator('[data-test="remove-sauce-labs-backpack"]')
    2) <button id="remove-sauce-labs-bike-light" name="remove-sauce-labs-bike-light" data-test="remove-sauce-labs-bike-light" class="btn btn_secondary btn_small btn_inventory ">Remove</button> aka locator('[data-test="remove-sauce-labs-bike-light"]')
    3) <button id="remove-sauce-labs-bolt-t-shirt" name="remove-sauce-labs-bolt-t-shirt" data-test="remove-sauce-labs-bolt-t-shirt" class="btn btn_secondary btn_small btn_inventory ">Remove</button> aka locator('[data-test="remove-sauce-labs-bolt-t-shirt"]')
    4) <button id="add-to-cart-sauce-labs-fleece-jacket" name="add-to-cart-sauce-labs-fleece-jacket" class="btn btn_primary btn_small btn_inventory " data-test="add-to-cart-sauce-labs-fleece-jacket">Add to cart</button> aka locator('[data-test="add-to-cart-sauce-labs-fleece-jacket"]')
    5) <button id="add-to-cart-sauce-labs-onesie" name="add-to-cart-sauce-labs-onesie" data-test="add-to-cart-sauce-labs-onesie" class="btn btn_primary btn_small btn_inventory ">Add to cart</button> aka locator('[data-test="add-to-cart-sauce-labs-onesie"]')
    6) <button class="btn btn_primary btn_small btn_inventory " id="add-to-cart-test.allthethings()-t-shirt-(red)" name="add-to-cart-test.allthethings()-t-shirt-(red)" data-test="add-to-cart-test.allthethings()-t-shirt-(red)">Add to cart</button> aka locator('[data-test="add-to-cart-test.allthethings()-t-shirt-(red)"]')

Call log:
  - Expect "toHaveText" locator('[data-test="inventory-item"]').locator('.btn_inventory') with timeout 5000ms
  - waiting for locator('[data-test="inventory-item"]').locator('.btn_inventory')

```

# Page snapshot

```yaml
- generic [ref=e3]:
  - generic [ref=e4]:
    - banner [ref=e5]:
      - generic [ref=e6]:
        - generic [ref=e7]:
          - button "Open Menu" [ref=e8] [cursor=pointer]
          - img "Open Menu" [ref=e9]
        - generic [ref=e10]: Swag Labs
        - button "Cart, 3 items" [ref=e13]:
          - generic [ref=e14]: "3"
      - button "Back to products" [ref=e17] [cursor=pointer]
    - main [ref=e18]:
      - generic [ref=e20]:
        - img "Test.allTheThings() T-Shirt (Red)" [ref=e22]
        - generic [ref=e23]:
          - generic [ref=e24]: Test.allTheThings() T-Shirt (Red)
          - generic [ref=e25]: This classic Sauce Labs t-shirt is perfect to wear when cozying up to your keyboard to automate a few tests. Super-soft and comfy ringspun combed cotton.
          - generic [ref=e26]: $15.99
          - button "Add to cart" [ref=e27] [cursor=pointer]
  - contentinfo [ref=e28]:
    - list [ref=e29]:
      - listitem [ref=e30]:
        - link "X" [ref=e31] [cursor=pointer]:
          - /url: https://x.com/saucelabs
      - listitem [ref=e32]:
        - link "Facebook" [ref=e33] [cursor=pointer]:
          - /url: https://www.facebook.com/saucelabs
      - listitem [ref=e34]:
        - link "LinkedIn" [ref=e35] [cursor=pointer]:
          - /url: https://www.linkedin.com/company/sauce-labs/
    - generic [ref=e36]: © 2026 Sauce Labs. All Rights Reserved. Terms of Service | Privacy Policy
```

# Test source

```ts
  1   | // spec: specs/swag-labs-ui-testing.md
  2   | // seed: tests/seed.spec.ts
  3   | import {expect, test} from '@playwright/test';
  4   | import products from '../Product-Data/products.json';
  5   | 
  6   | const CATALOG_URL = 'https://www.saucedemo.com/inventory.html';
  7   | const CART_BADGE = '[data-test="shopping-cart-badge"]';
  8   | const CART_LINK = '[data-test="shopping-cart-link"]';
  9   | 
  10  | test.describe('Plusieurs articles et persistance du panier', () => {
  11  |     test.beforeEach(async ({page}) => {
  12  |         // État initial du scénario SL-12 : catalogue affiché, panier vide, sans badge.
  13  |         await page.goto('/');
  14  |         await page.getByRole('textbox', {name: 'Username'}).fill('standard_user');
  15  |         await page.getByLabel('Password').fill('secret_sauce');
  16  |         await page.getByRole('button', {name: 'Login'}).click();
  17  | 
  18  |         await expect(page).toHaveURL(CATALOG_URL);
  19  |         await expect(page.locator(CART_BADGE)).toHaveCount(0);
  20  |         await expect(page.locator(CART_LINK)).toHaveCount(1);
  21  |     });
  22  | 
  23  |     test('TC01: Ajout de trois produits depuis la grille et un depuis sa fiche — badge à 4', async ({page}) => {
  24  |         // 1. Ajouter deux produits en cliquant sur le bouton 'Add to cart'
  25  |         for (let i = 0; i < products.length; i++) {
  26  |             if (i == 3) {
  27  |                 break;
  28  |             }
  29  |             const addProdBtn = page.locator('[data-test="inventory-item"]')
  30  |                 .filter({hasText: products[i].name})
  31  |                 .locator('.btn_inventory');
  32  |             await expect(addProdBtn).toBeVisible();
  33  |             await expect(addProdBtn).toHaveCount(1);
  34  |             await addProdBtn.click();
  35  |             await expect(addProdBtn).toHaveText('Remove');
  36  |             console.log("A product with id : ", products[i].id, " was added successfully")
  37  |         }
  38  |         expect(parseInt(await page.locator(CART_BADGE).innerText())).toBe(3);
  39  |         await expect(page.locator(CART_LINK)).toHaveAttribute('aria-label', 'Cart, 3 items');
  40  | 
  41  |         // 2. Cliquer sur un produit qui existe dans le catalogue
  42  |         const prodLink = page.locator('[data-test="inventory-item-name"]').filter({hasText: 'Test.allTheThings() T-Shirt (Red)'});
  43  |         await expect(prodLink).toBeVisible();
  44  |         await expect(prodLink).toHaveCount(1);
  45  |         await prodLink.click();
  46  | 
  47  |         // 3. Vérifier la navigation vers la fiche du produit correspond
  48  |         await expect(page).toHaveURL('https://www.saucedemo.com/inventory-item.html?id=3');
  49  | 
  50  |         // 4. Ajouter le produit depuis sa fiche
  51  |         const detailsProdBtn = page.locator('[data-test="inventory-item"]').locator('.btn_inventory');
  52  |         await expect(detailsProdBtn).toHaveText('Add to cart');
  53  |         await expect(detailsProdBtn).toHaveCount(1);
  54  |         await expect(detailsProdBtn).toBeVisible();
  55  | 
  56  |         // 5. Vérifier que le texte du button est 'Add to cart'
  57  |         await detailsProdBtn.click();
  58  |         console.log("A product 'Test.allTheThings() T-Shirt (Red)' was added successfully")
  59  | 
  60  |         // 6. Vérifier que le texte du button se change à 'Remove'
  61  |         await expect(detailsProdBtn).toHaveText('Remove');
  62  | 
  63  |         // 7. Vérifier que le badge du panier est visible et indique exactement trois articles (`4`), sans doublon.
  64  |         expect(parseInt(await page.locator(CART_BADGE).innerText())).toBe(4);
  65  |         await expect(page.locator(CART_LINK)).toHaveAttribute('aria-label', 'Cart, 4 items');
  66  |     });
  67  | 
  68  |     test('TC02: Persistance après rechargement', async ({page}) => {
  69  |         // 1. Ajouter deux produits en cliquant sur le bouton 'Add to cart'
  70  |         for (let i = 0; i < products.length; i++) {
  71  |             if (i == 3) {
  72  |                 break;
  73  |             }
  74  |             const addProdBtn = page.locator('[data-test="inventory-item"]')
  75  |                 .filter({hasText: products[i].name})
  76  |                 .locator('.btn_inventory');
  77  |             await expect(addProdBtn).toBeVisible();
  78  |             await expect(addProdBtn).toHaveCount(1);
  79  |             await addProdBtn.click();
  80  |             await expect(addProdBtn).toHaveText('Remove');
  81  |             console.log("A product with id : ", products[i].id, " was added successfully")
  82  |         }
  83  | 
  84  |         // 2. Cliquer sur un produit qui existe dans le catalogue
  85  |         const prodLink = page.locator('[data-test="inventory-item-name"]').filter({hasText: 'Test.allTheThings() T-Shirt (Red)'});
  86  |         await expect(prodLink).toBeVisible();
  87  |         await expect(prodLink).toHaveCount(1);
  88  |         await prodLink.click();
  89  | 
  90  |         // 3. Vérifier la navigation vers la fiche du produit correspond
  91  |         await expect(page).toHaveURL('https://www.saucedemo.com/inventory-item.html?id=3');
  92  | 
  93  |         // 4. Ajouter le produit depuis sa fiche
  94  |         const detailsProdBtn = page.locator('[data-test="inventory-item"]').locator('.btn_inventory');
> 95  |         await expect(detailsProdBtn).toHaveText('Add to cart');
      |                                      ^ Error: expect(locator).toHaveText(expected) failed
  96  |         await expect(detailsProdBtn).toHaveCount(1);
  97  |         await expect(detailsProdBtn).toBeVisible();
  98  | 
  99  |         await detailsProdBtn.click();
  100 |         console.log("A product 'Test.allTheThings() T-Shirt (Red)' was added successfully");
  101 | 
  102 |         expect(parseInt(await page.locator(CART_BADGE).innerText())).toBe(4);
  103 |         await expect(page.locator(CART_LINK)).toHaveAttribute('aria-label', 'Cart, 4 items');
  104 | 
  105 |         // 6. Retourner vers la catalogue page
  106 |         await page.getByRole('button', {name: 'Back to products'}).click();
  107 | 
  108 |         // 7. Recharger la page de la catalogue (l'inventaire)
  109 |         await page.reload();
  110 | 
  111 |         // 8. Vérifier que le nombre d'articles et le contenu du panier persistent à travers le rechargement
  112 |         await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
  113 |         await expect(page.locator(CART_BADGE)).toHaveCount(1);
  114 |         await expect(page.locator(CART_BADGE)).toBeVisible();
  115 |         expect(parseInt(await page.locator(CART_BADGE).innerText())).toBe(4);
  116 |         await expect(page.locator(CART_LINK)).toHaveCount(1);
  117 |         await expect(page.locator(CART_LINK)).toBeVisible();
  118 |         await expect(page.locator(CART_LINK)).toHaveAttribute('aria-label', 'Cart, 4 items');
  119 |     });
  120 | 
  121 |     test('TC03: Persistance aprés rechargement et navigations, puis retrait d\'un article', async ({page}) => {
  122 |         // Prérequis : le panier contient quatre articles (issus des étapes 1 et 2 du plan).
  123 | 
  124 |         // 1. Ajouter trois produits depuis la grille en cliquant sur le bouton 'Add to cart'
  125 |         for (let i = 0; i < products.length; i++) {
  126 |             if (i == 3) {
  127 |                 break;
  128 |             }
  129 |             const addProdBtn = page.locator('[data-test="inventory-item"]')
  130 |                 .filter({hasText: products[i].name})
  131 |                 .locator('.btn_inventory');
  132 |             await expect(addProdBtn).toBeVisible();
  133 |             await expect(addProdBtn).toHaveCount(1);
  134 |             await addProdBtn.click();
  135 |             await expect(addProdBtn).toHaveText('Remove');
  136 |             console.log('A product with id : ', products[i].id, ' was added successfully');
  137 |         }
  138 |         expect(parseInt(await page.locator(CART_BADGE).innerText())).toBe(3);
  139 | 
  140 |         // 2. Ouvrir la fiche d'un quatriéme produit et l'ajouter depuis sa fiche
  141 |         const prodLink = page.locator('[data-test="inventory-item-name"]').filter({hasText: 'Test.allTheThings() T-Shirt (Red)'});
  142 |         await expect(prodLink).toBeVisible();
  143 |         await expect(prodLink).toHaveCount(1);
  144 |         await prodLink.click();
  145 |         await expect(page).toHaveURL('https://www.saucedemo.com/inventory-item.html?id=3');
  146 | 
  147 |         const detailsProdBtn = page.locator('[data-test="inventory-item"]').locator('.btn_inventory');
  148 |         await expect(detailsProdBtn).toHaveText('Add to cart');
  149 |         await expect(detailsProdBtn).toBeVisible();
  150 |         await detailsProdBtn.click();
  151 |         await expect(detailsProdBtn).toHaveText('Remove');
  152 |         console.log("A product 'Test.allTheThings() T-Shirt (Red)' was added successfully");
  153 | 
  154 |         expect(parseInt(await page.locator(CART_BADGE).innerText())).toBe(4);
  155 |         await expect(page.locator(CART_LINK)).toHaveAttribute('aria-label', 'Cart, 4 items');
  156 | 
  157 |         // 3. Recharger la page et vérifier que le badge indique toujours `4`
  158 |         await page.getByRole('button', {name: 'Back to products'}).click();
  159 |         await expect(page).toHaveURL(CATALOG_URL);
  160 |         await page.reload();
  161 |         await expect(page.locator(CART_BADGE)).toHaveCount(1);
  162 |         await expect(page.locator(CART_BADGE)).toBeVisible();
  163 |         expect(parseInt(await page.locator(CART_BADGE).innerText())).toBe(4);
  164 |         await expect(page.locator(CART_LINK)).toHaveAttribute('aria-label', 'Cart, 4 items');
  165 | 
  166 |         // 4. Naviguer vers la fiche d'un produit puis revenir au catalogue, badge inchangé
  167 |         const ficheProdLink = page.locator('[data-test="inventory-item-name"]').filter({hasText: products[0].name});
  168 |         await expect(ficheProdLink).toBeVisible();
  169 |         await ficheProdLink.click();
  170 |         await expect(page).toHaveURL('https://www.saucedemo.com/inventory-item.html?id=' + products[0].id);
  171 |         await expect(page.locator(CART_BADGE)).toHaveText('4');
  172 | 
  173 |         await page.getByRole('button', {name: 'Back to products'}).click();
  174 |         await expect(page).toHaveURL(CATALOG_URL);
  175 |         await expect(page.locator(CART_BADGE)).toHaveText('4');
  176 | 
  177 |         // 5. Ouvrir le panier et vérifier que les quatre articles y sont listés, puis revenir au catalogue
  178 |         await page.locator(CART_LINK).click();
  179 |         await expect(page).toHaveURL('https://www.saucedemo.com/cart.html');
  180 |         const cartItems = page.locator('[data-test="inventory-item"]');
  181 |         await expect(cartItems).toHaveCount(4);
  182 |         for (let i = 0; i < 3; i++) {
  183 |             await expect(page.locator('[data-test="inventory-item-name"]').filter({hasText: products[i].name})).toHaveCount(1);
  184 |         }
  185 |         await expect(page.locator('[data-test="inventory-item-name"]').filter({hasText: 'Test.allTheThings() T-Shirt (Red)'})).toHaveCount(1);
  186 | 
  187 |         await page.getByRole('button', {name: 'Continue Shopping'}).click();
  188 |         await expect(page).toHaveURL(CATALOG_URL);
  189 | 
  190 |         // 6. Retirer un seul article (le produit visé) depuis la grille du catalogue
  191 |         const removeProdBtn = page.locator('[data-test="inventory-item"]')
  192 |             .filter({hasText: products[0].name})
  193 |             .locator('.btn_inventory');
  194 |         await expect(removeProdBtn).toHaveText('Remove');
  195 |         await removeProdBtn.click();
```