# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: SwagLabs\Cart-Badge\SL-11.spec.ts >> Ajout, retrait et badge du panier >> TC04: Ajout multiple produits en utilisant un fichier json
- Location: tests\SwagLabs\Cart-Badge\SL-11.spec.ts:144:5

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: 1
Received: 6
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
        - button "Cart, 6 items" [ref=e13]:
          - generic [ref=e14]: "6"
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
              - button "Remove" [ref=e36] [cursor=pointer]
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
              - button "Remove" [ref=e48] [cursor=pointer]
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
              - button "Remove" [ref=e72] [cursor=pointer]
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
              - button "Remove" [ref=e84] [cursor=pointer]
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
              - button "Remove" [ref=e96] [cursor=pointer]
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
  60  |         // 3. Vérifier que le panier badge se compte 1 produit
  61  |         await expect(page.locator(CART_BADGE)).toHaveCount(1);
  62  |         expect(parseInt(await page.locator(CART_BADGE).innerText())).toBe(1);
  63  | 
  64  |         // 4. Retirer le produit en cliquant sur le bouton 'Remove'
  65  |         await addProdBtn.click();
  66  | 
  67  |         // 5. Vérifier que le Texte du bouton se change à 'Add to cart'
  68  |         await expect(addProdBtn).toHaveText('Add to cart');
  69  | 
  70  |         // 6. Vérifier que le panier badge est vide et aucun produit existe dans le panier
  71  |         await expect(page.locator(CART_BADGE)).toHaveCount(0);
  72  |         await expect(page.locator(CART_BADGE)).not.toBeVisible();
  73  | 
  74  |         await expect(page.locator(CART_LINK)).toHaveCount(1);
  75  |         await expect(page.locator(CART_LINK)).toBeVisible();
  76  | 
  77  |         await expect(page.locator(CART_LINK)).toHaveAttribute('aria-label', 'Cart, empty');
  78  | 
  79  |         // 7. Afficher le message en expliquant que le panier est vide
  80  |         const emptyCartMsg = await page.locator(CART_LINK).getAttribute('aria-label');
  81  |         console.log("Message cart is empty by attribute : ", emptyCartMsg);
  82  |     });
  83  | 
  84  |     test('TC03: Ajouter de nouveau le même produit', async ({page}) => {
  85  |         // TODO: implémenter les étapes 1 à  du scénario SL-11.
  86  |         // 1. Ajouter un produit, cliquer sur le bouton 'Add to cart'
  87  |         const addProdBtn = page.locator('[data-test="inventory-item"]')
  88  |             .filter({hasText: 'Test.allTheThings() T-Shirt (Red)'})
  89  |             .locator('.btn_inventory');
  90  | 
  91  |         await expect(addProdBtn).toBeVisible();
  92  |         await expect(addProdBtn).toHaveCount(1);
  93  | 
  94  |         await addProdBtn.click();
  95  | 
  96  |         // 2. Vérifier que le bouton se change en 'Remove'
  97  |         await expect(addProdBtn).toHaveText('Remove');
  98  | 
  99  |         // 3. Vérifier que le panier badge se compte 1 produit
  100 |         await expect(page.locator(CART_BADGE)).toHaveCount(1);
  101 |         expect(parseInt(await page.locator(CART_BADGE).innerText())).toBe(1);
  102 | 
  103 |         // 4. Retirer le produit en cliquant sur le bouton 'Remove'
  104 |         await addProdBtn.click();
  105 | 
  106 |         // 5. Vérifier que le Texte du bouton se change à 'Add to cart'
  107 |         await expect(addProdBtn).toHaveText('Add to cart');
  108 | 
  109 |         // 6. Vérifier que le panier badge est vide et aucun produit existe dans le panier
  110 |         await expect(page.locator(CART_BADGE)).toHaveCount(0);
  111 |         await expect(page.locator(CART_BADGE)).not.toBeVisible();
  112 | 
  113 |         await expect(page.locator(CART_LINK)).toHaveCount(1);
  114 |         await expect(page.locator(CART_LINK)).toBeVisible();
  115 | 
  116 |         await expect(page.locator(CART_LINK)).toHaveAttribute('aria-label', 'Cart, empty');
  117 | 
  118 |         // 7. Afficher le message en expliquant que le panier est vide
  119 |         const emptyCartMsg = await page.locator(CART_LINK).getAttribute('aria-label');
  120 |         console.log("Message cart is empty by attribute : ", emptyCartMsg);
  121 | 
  122 |         // 8. Ajouter de nouveau le produit
  123 |         await expect(addProdBtn).toBeVisible();
  124 |         await expect(addProdBtn).toHaveCount(1);
  125 |         await addProdBtn.click();
  126 | 
  127 |         // 9. Vérifier que le Texte du bouton se change à 'Remove'
  128 |         await expect(addProdBtn).toHaveText('Remove');
  129 | 
  130 |         // 10. Vérifier la synchronisation de bouton et de badge
  131 |         await expect(page.locator(CART_BADGE)).toHaveCount(1);
  132 |         await expect(page.locator(CART_BADGE)).toBeVisible();
  133 |         expect(parseInt(await page.locator(CART_BADGE).innerText())).toBe(1);
  134 | 
  135 |         await expect(page.locator(CART_LINK)).toHaveCount(1);
  136 |         await expect(page.locator(CART_LINK)).toBeVisible();
  137 |         await expect(page.locator(CART_LINK)).toHaveAttribute('aria-label', 'Cart, 1 items');
  138 | 
  139 |         // 11. Afficher un message en expliquant que le panier se compte 1 produit
  140 |         const notEmptyCartMsg = await page.locator(CART_LINK).getAttribute('aria-label');
  141 |         console.log("After add again product,message cart is not empty by attribute : ", notEmptyCartMsg);
  142 |     });
  143 | 
  144 |     test('TC04: Ajout multiple produits en utilisant un fichier json', async ({page}) => {
  145 |         // 1. Ajouter multiple produits en cliquant sur le bouton 'Add to cart'
  146 |         for (let prod of products) {
  147 |             const addProdBtn = page.locator('[data-test="inventory-item"]')
  148 |                 .filter({hasText: prod.name})
  149 |                 .locator('.btn_inventory');
  150 |             await expect(addProdBtn).toBeVisible();
  151 |             await expect(addProdBtn).toHaveCount(1);
  152 |             await addProdBtn.click();
  153 |             await expect(addProdBtn).toHaveText('Remove');
  154 |             console.log("A product with id : ", prod.id, " was added successfully")
  155 |         }
  156 | 
  157 |         // 2. Vérifier que le badge du panier est rempli par le nombre attendu des produits
  158 |         await expect(page.locator(CART_BADGE)).toBeVisible();
  159 |         await expect(page.locator(CART_BADGE)).toHaveCount(1);
> 160 |         expect(parseInt(await page.locator(CART_BADGE).innerText())).toBe(1);
      |                                                                      ^ Error: expect(received).toBe(expected) // Object.is equality
  161 | 
  162 |         // 3. Afficher un message en expliquant que le panier se compte le nombre des produits attendu
  163 |         const notEmptyCartMsg = await page.locator(CART_LINK).getAttribute('aria-label');
  164 |         console.log("After add again product,message cart is not empty by attribute : ", notEmptyCartMsg);
  165 |     });
  166 | });
```