# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: SwagLabs\Cart-Badge\SL-11.spec.ts >> Ajout, retrait et badge du panier >> TC01: Ajout un produit — badge et bouton synchronisés
- Location: tests\SwagLabs\Cart-Badge\SL-11.spec.ts:21:5

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: locator('[data-test="inventory-item"]').filter({ hasText: 'Sauce Labs Bolt T-Shirt' }).locator('.inventory_item').filter({ hasText: 'Sauce Labs Bolt T-Shirt' }).locator('.btn_inventory')
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" locator('[data-test="inventory-item"]').filter({ hasText: 'Sauce Labs Bolt T-Shirt' }).locator('.inventory_item').filter({ hasText: 'Sauce Labs Bolt T-Shirt' }).locator('.btn_inventory') with timeout 5000ms
  - waiting for locator('[data-test="inventory-item"]').filter({ hasText: 'Sauce Labs Bolt T-Shirt' }).locator('.inventory_item').filter({ hasText: 'Sauce Labs Bolt T-Shirt' }).locator('.btn_inventory')

```

```yaml
- banner:
  - button "Open Menu"
  - img "Open Menu"
  - text: Swag Labs
  - button "Cart, empty"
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
  - button "Add to cart"
  - button "View details for Sauce Labs Bike Light":
    - img "Sauce Labs Bike Light"
  - button "View details for Sauce Labs Bike Light": Sauce Labs Bike Light
  - text: A red light isn't the desired state in testing but it sure helps when riding your bike at night. Water-resistant with 3 lighting modes, 1 AAA battery included. $9.99
  - button "Add to cart"
  - button "View details for Sauce Labs Bolt T-Shirt":
    - img "Sauce Labs Bolt T-Shirt"
  - button "View details for Sauce Labs Bolt T-Shirt": Sauce Labs Bolt T-Shirt
  - text: Get your testing superhero on with the Sauce Labs bolt T-shirt. From American Apparel, 100% ringspun combed cotton, heather gray with red bolt. $15.99
  - button "Add to cart"
  - button "View details for Sauce Labs Fleece Jacket":
    - img "Sauce Labs Fleece Jacket"
  - button "View details for Sauce Labs Fleece Jacket": Sauce Labs Fleece Jacket
  - text: It's not every day that you come across a midweight quarter-zip fleece jacket capable of handling everything from a relaxing day outdoors to a busy day at the office. $49.99
  - button "Add to cart"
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
  4  | 
  5  | const CATALOG_URL = 'https://www.saucedemo.com/inventory.html';
  6  | const CART_BADGE = '[data-test="shopping-cart-badge"]';
  7  | 
  8  | test.describe('Ajout, retrait et badge du panier', () => {
  9  |     test.beforeEach(async ({page}) => {
  10 |         // État initial du scénario SL-11 : catalogue affiché, panier vide, sans badge.
  11 |         await page.goto('/');
  12 |         await page.getByRole('textbox', {name: 'Username'}).fill('standard_user');
  13 |         await page.getByLabel('Password').fill('secret_sauce');
  14 |         await page.getByRole('button', {name: 'Login'}).click();
  15 | 
  16 |         await expect(page).toHaveURL(CATALOG_URL);
  17 |         await expect(page.locator(CART_BADGE)).toHaveCount(0);
  18 |         await expect(page.locator('[data-test="inventory-item"]').first()).toBeVisible();
  19 |     });
  20 | 
  21 |     test('TC01: Ajout un produit — badge et bouton synchronisés', async ({page}) => {
  22 |         // TODO: implémenter les étapes 1 à 3 du scénario SL-11.
  23 | 
  24 |         // 1. Cliquer sur le bouton 'Add to cart' d'un produit
  25 |         const card = page.locator('[data-test="inventory-item"]').filter({hasText: 'Sauce Labs Bolt T-Shirt'})
  26 |         const addProdBtn = card.locator('.inventory_item')
  27 |             .filter({hasText: 'Sauce Labs Bolt T-Shirt'})
  28 |             .locator('.btn_inventory');
  29 | 
> 30 |         await expect(addProdBtn).toBeVisible();
     |                                  ^ Error: expect(locator).toBeVisible() failed
  31 |         await expect(addProdBtn).toHaveCount(1);
  32 | 
  33 |         await addProdBtn.click();
  34 | 
  35 |         // 2. Vérifier que le bouton se change en 'Remove'
  36 |         await expect(addProdBtn).toHaveText('Remove');
  37 | 
  38 |         // 3. Vérifier que le panier badge se compte 1 produit
  39 |         await expect(page.locator(CART_BADGE)).toHaveCount(1);
  40 |         expect(parseInt(await page.locator(CART_BADGE).innerText())).toBe(1);
  41 |     });
  42 | 
  43 |     test("TC02: Aprés Ajout d'un produit, retirer le produit et observer à nouveau le badge et le bouton", async ({page}) => {
  44 |         // TODO: implémenter les étapes 1 à 3 du scénario SL-11.
  45 |         // 1. Cliquer sur le bouton 'Add to cart' d'un produit
  46 |     });
  47 | });
  48 | 
  49 | 
  50 | /*
  51 |          * Description du cas de test (implémentation volontairement laissée vide — TODO).
  52 |          *
  53 |          * Étapes :
  54 |          * 1. Ajouter un produit depuis la grille du catalogue (bouton `Add to cart` du produit)
  55 |          *    et observer le badge du panier ainsi que l’état du bouton du produit.
  56 |          * 2. Retirer le produit (bouton `Remove` du même produit) et observer à nouveau
  57 |          *    le badge et l’état du bouton.
  58 |          * 3. Ajouter de nouveau le même produit.
  59 |          *
  60 |          * Résultat attendu :
  61 |          * - Le badge apparaît avec la valeur `1` après l'ajout, disparaît après le retrait,
  62 |          *   puis réapparaît avec la valeur `1` après le réajout.
  63 |          * - Le bouton bascule entre `Add to cart` et `Remove` à chaque action,
  64 |          *   sans ajout en double (le badge reste à `1`).
  65 |          * - Échec si le badge ne reflète pas le nombre d'articles ou si le bouton ne change pas d’état.
  66 |          */
```