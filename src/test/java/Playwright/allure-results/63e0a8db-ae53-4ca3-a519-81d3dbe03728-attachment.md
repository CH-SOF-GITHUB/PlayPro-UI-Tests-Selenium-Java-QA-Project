# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: SwagLabs\Cart-Badge\SL-11.spec.ts >> Ajout, retrait et badge du panier >> TC01: Ajout un produit — badge et bouton synchronisés
- Location: tests\SwagLabs\Cart-Badge\SL-11.spec.ts:21:5

# Error details

```
Error: expect(received).toEqual(expected) // deep equality

Expected: "Remove"
Received: Promise {}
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
        - button "Cart, 1 items" [ref=e13]:
          - generic [ref=e14]: "1"
      - generic [ref=e15]:
        - generic [ref=e16]: Products
        - generic [ref=e18] [cursor=pointer]:
          - generic [ref=e19]: Name (A to Z)
          - combobox "Sort products" [ref=e20]:
            - option "Name (A to Z)" [selected]
            - option "Name (Z to A)"
            - option "Price (low to high)"
            - option "Price (high to low)"
    - main [ref=e21]:
      - generic [ref=e24]:
        - generic [ref=e25]:
          - button "View details for Sauce Labs Backpack" [ref=e27] [cursor=pointer]:
            - img "Sauce Labs Backpack" [ref=e28]
          - generic [ref=e29]:
            - generic [ref=e30]:
              - button "View details for Sauce Labs Backpack" [ref=e31] [cursor=pointer]:
                - generic [ref=e32]: Sauce Labs Backpack
              - generic [ref=e33]: carry.allTheThings() with the sleek, streamlined Sly Pack that melds uncompromising style with unequaled laptop and tablet protection.
            - generic [ref=e34]:
              - generic [ref=e35]: $29.99
              - button "Add to cart" [ref=e36] [cursor=pointer]
        - generic [ref=e37]:
          - button "View details for Sauce Labs Bike Light" [ref=e39] [cursor=pointer]:
            - img "Sauce Labs Bike Light" [ref=e40]
          - generic [ref=e41]:
            - generic [ref=e42]:
              - button "View details for Sauce Labs Bike Light" [ref=e43] [cursor=pointer]:
                - generic [ref=e44]: Sauce Labs Bike Light
              - generic [ref=e45]: A red light isn't the desired state in testing but it sure helps when riding your bike at night. Water-resistant with 3 lighting modes, 1 AAA battery included.
            - generic [ref=e46]:
              - generic [ref=e47]: $9.99
              - button "Add to cart" [ref=e48] [cursor=pointer]
        - generic [ref=e49]:
          - button "View details for Sauce Labs Bolt T-Shirt" [ref=e51] [cursor=pointer]:
            - img "Sauce Labs Bolt T-Shirt" [ref=e52]
          - generic [ref=e53]:
            - generic [ref=e54]:
              - button "View details for Sauce Labs Bolt T-Shirt" [ref=e55] [cursor=pointer]:
                - generic [ref=e56]: Sauce Labs Bolt T-Shirt
              - generic [ref=e57]: Get your testing superhero on with the Sauce Labs bolt T-shirt. From American Apparel, 100% ringspun combed cotton, heather gray with red bolt.
            - generic [ref=e58]:
              - generic [ref=e59]: $15.99
              - button "Remove" [ref=e60] [cursor=pointer]
        - generic [ref=e61]:
          - button "View details for Sauce Labs Fleece Jacket" [ref=e63] [cursor=pointer]:
            - img "Sauce Labs Fleece Jacket" [ref=e64]
          - generic [ref=e65]:
            - generic [ref=e66]:
              - button "View details for Sauce Labs Fleece Jacket" [ref=e67] [cursor=pointer]:
                - generic [ref=e68]: Sauce Labs Fleece Jacket
              - generic [ref=e69]: It's not every day that you come across a midweight quarter-zip fleece jacket capable of handling everything from a relaxing day outdoors to a busy day at the office.
            - generic [ref=e70]:
              - generic [ref=e71]: $49.99
              - button "Add to cart" [ref=e72] [cursor=pointer]
        - generic [ref=e73]:
          - button "View details for Sauce Labs Onesie" [ref=e75] [cursor=pointer]:
            - img "Sauce Labs Onesie" [ref=e76]
          - generic [ref=e77]:
            - generic [ref=e78]:
              - button "View details for Sauce Labs Onesie" [ref=e79] [cursor=pointer]:
                - generic [ref=e80]: Sauce Labs Onesie
              - generic [ref=e81]: Rib snap infant onesie for the junior automation engineer in development. Reinforced 3-snap bottom closure, two-needle hemmed sleeved and bottom won't unravel.
            - generic [ref=e82]:
              - generic [ref=e83]: $7.99
              - button "Add to cart" [ref=e84] [cursor=pointer]
        - generic [ref=e85]:
          - button "View details for Test.allTheThings() T-Shirt (Red)" [ref=e87] [cursor=pointer]:
            - img "Test.allTheThings() T-Shirt (Red)" [ref=e88]
          - generic [ref=e89]:
            - generic [ref=e90]:
              - button "View details for Test.allTheThings() T-Shirt (Red)" [ref=e91] [cursor=pointer]:
                - generic [ref=e92]: Test.allTheThings() T-Shirt (Red)
              - generic [ref=e93]: This classic Sauce Labs t-shirt is perfect to wear when cozying up to your keyboard to automate a few tests. Super-soft and comfy ringspun combed cotton.
            - generic [ref=e94]:
              - generic [ref=e95]: $15.99
              - button "Add to cart" [ref=e96] [cursor=pointer]
  - contentinfo [ref=e97]:
    - list [ref=e98]:
      - listitem [ref=e99]:
        - link "X" [ref=e100] [cursor=pointer]:
          - /url: https://x.com/saucelabs
      - listitem [ref=e101]:
        - link "Facebook" [ref=e102] [cursor=pointer]:
          - /url: https://www.facebook.com/saucelabs
      - listitem [ref=e103]:
        - link "LinkedIn" [ref=e104] [cursor=pointer]:
          - /url: https://www.linkedin.com/company/sauce-labs/
    - generic [ref=e105]: © 2026 Sauce Labs. All Rights Reserved. Terms of Service | Privacy Policy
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
  26 |         const addProdBtn = page.locator('.inventory_item')
  27 |             .filter({hasText: 'Sauce Labs Bolt T-Shirt'})
  28 |             .locator('.btn_inventory');
  29 | 
  30 |         await expect(addProdBtn).toBeVisible();
  31 |         await expect(addProdBtn).toHaveCount(1);
  32 | 
  33 |         await addProdBtn.click();
  34 | 
  35 |         // 2. Vérifier que le bouton se change en 'Remove'
  36 |         let btnText = addProdBtn.innerText();
> 37 |         expect(btnText).toEqual('Remove');
     |                         ^ Error: expect(received).toEqual(expected) // deep equality
  38 | 
  39 |         // 3. Vérifier que le panier badge se compte 1 produit
  40 |         await expect(page.locator(CART_BADGE)).toHaveCount(1);
  41 |         expect(parseInt(await page.locator(CART_BADGE).innerText())).toBe(1);
  42 |     });
  43 | });
  44 | 
  45 | 
  46 | /*
  47 |          * Description du cas de test (implémentation volontairement laissée vide — TODO).
  48 |          *
  49 |          * Étapes :
  50 |          * 1. Ajouter un produit depuis la grille du catalogue (bouton `Add to cart` du produit)
  51 |          *    et observer le badge du panier ainsi que l’état du bouton du produit.
  52 |          * 2. Retirer le produit (bouton `Remove` du même produit) et observer à nouveau
  53 |          *    le badge et l’état du bouton.
  54 |          * 3. Ajouter de nouveau le même produit.
  55 |          *
  56 |          * Résultat attendu :
  57 |          * - Le badge apparaît avec la valeur `1` après l'ajout, disparaît après le retrait,
  58 |          *   puis réapparaît avec la valeur `1` après le réajout.
  59 |          * - Le bouton bascule entre `Add to cart` et `Remove` à chaque action,
  60 |          *   sans ajout en double (le badge reste à `1`).
  61 |          * - Échec si le badge ne reflète pas le nombre d'articles ou si le bouton ne change pas d’état.
  62 |          */
```