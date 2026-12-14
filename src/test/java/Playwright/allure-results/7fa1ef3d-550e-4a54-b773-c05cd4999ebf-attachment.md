# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: ..\.features-gen\tests\BDD\features\cart.feature.spec.js >> Swag Labs Cart >> Add multiple products and delete them from cart
- Location: .features-gen\tests\BDD\features\cart.feature.spec.js:41:3

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.click: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('[data-test="inventory-item"]').nth(2).locator('.btn.btn_secondary.btn_small.cart_button')

```

# Test source

```ts
  88  |     }
  89  | 
  90  | });
  91  | 
  92  | Then('The cart badge account should be equal to number of products added', async ({page}) => {
  93  |     // Step: Then The cart badge account should be equal to number of products added
  94  |     // From: tests\BDD\features\cart.feature:24:5
  95  |     const cartBadge = page.locator('.shopping_cart_badge');
  96  |     await expect(cartBadge).toBeVisible();
  97  |     await expect(cartBadge).toHaveCount(1);
  98  |     await expect(cartBadge).toHaveText("4");
  99  | 
  100 |     const cartLink = page.locator('.shopping_cart_link');
  101 |     await expect(cartLink).toBeVisible();
  102 |     await expect(cartLink).toHaveCount(1);
  103 |     await expect(cartLink).toHaveAttribute('aria-label', 'Cart, 4 items');
  104 | });
  105 | 
  106 | Then('The cart should be contain the products already added', async ({page}) => {
  107 |     // Step: And The cart should be contained the products already added
  108 |     // From: tests\BDD\features\cart.feature:27:5
  109 |     const cartTitle = page.locator('.title');
  110 |     await expect(cartTitle).toHaveText('Your Cart');
  111 | 
  112 |     const cartItems = page.locator('[data-test="inventory-item"]');
  113 |     await expect(cartItems).toHaveCount(4);
  114 | 
  115 |     //
  116 |     const firstCartProdQte = cartItems.locator('[data-test="item-quantity"]').first();
  117 |     expect(parseInt(await firstCartProdQte.innerText())).toBe(1);
  118 | 
  119 |     const firstCartProdName = cartItems.locator('[data-test="inventory-item-name"]').first();
  120 |     await expect(firstCartProdName).toHaveText('Sauce Labs Bolt T-Shirt');
  121 | 
  122 |     const firstCartProdDesc = cartItems.locator('[data-test="inventory-item-desc"]').first();
  123 |     await expect(firstCartProdDesc).toHaveText("Get your testing superhero on with the Sauce Labs bolt T-shirt. From American Apparel, 100% ringspun combed cotton, heather gray with red bolt.");
  124 | 
  125 |     const firstCartProdPrice = cartItems.locator('[data-test="inventory-item-price"]').first();
  126 |     await expect(firstCartProdPrice).toHaveText('$15.99');
  127 |     //
  128 |     const lastCartProdQte = cartItems.locator('[data-test="item-quantity"]').last();
  129 |     expect(parseInt(await lastCartProdQte.innerText())).toBe(1);
  130 | 
  131 |     const lastCartProdName = cartItems.locator('[data-test="inventory-item-name"]').last();
  132 |     await expect(lastCartProdName).toHaveText('Test.allTheThings() T-Shirt (Red)');
  133 | 
  134 |     const lastCartProdDesc = cartItems.locator('[data-test="inventory-item-desc"]').last();
  135 |     await expect(lastCartProdDesc).toHaveText("This classic Sauce Labs t-shirt is perfect to wear when cozying up to your keyboard to automate a few tests. Super-soft and comfy ringspun combed cotton.");
  136 | 
  137 |     const lastCartProdPrice = cartItems.locator('[data-test="inventory-item-price"]').last();
  138 |     await expect(lastCartProdPrice).toHaveText('$15.99');
  139 | 
  140 |     //
  141 |     const CartRemoveBtn = cartItems.locator('.btn.btn_secondary.btn_small.cart_button');
  142 |     await expect(CartRemoveBtn).toHaveCount(4);
  143 |     await expect(CartRemoveBtn).toHaveText(['Remove', 'Remove', 'Remove', 'Remove']);
  144 |     (await CartRemoveBtn.all()).forEach(prod => expect(prod).toBeVisible());
  145 |     //
  146 |     const continueBtn = page.getByRole('button', {name: 'Continue Shopping'});
  147 |     await expect(continueBtn).toBeVisible();
  148 |     await expect(continueBtn).toHaveCount(1);
  149 |     //
  150 |     const checkoutBtn = page.getByRole('button', {name: 'Checkout'});
  151 |     await expect(checkoutBtn).toBeVisible();
  152 |     await expect(checkoutBtn).toHaveCount(1);
  153 | });
  154 | 
  155 | Then('I click on Remove button', async ({page}) => {
  156 |     // Step: And I click on Remove button
  157 |     // From: tests\BDD\features\cart.feature:39:5
  158 |     const cartItems = page.locator('[data-test="inventory-item"]');
  159 |     const remove = cartItems.locator('.btn.btn_secondary.btn_small.cart_button');
  160 |     await remove.click();
  161 | });
  162 | 
  163 | Then('The product should be deleted and The cart should be empty', async ({page}) => {
  164 |     // Step: Then The product should be deleted and The cart should be empty
  165 |     // From: tests\BDD\features\cart.feature:40:5
  166 |     const cartBadge = page.locator('.shopping_cart_badge');
  167 |     await expect(cartBadge).not.toBeVisible();
  168 |     await expect(cartBadge).toHaveCount(0);
  169 | 
  170 |     const cartLink = page.locator('.shopping_cart_link');
  171 |     await expect(cartLink).toBeVisible();
  172 |     await expect(cartLink).toHaveCount(1);
  173 |     await expect(cartLink).toHaveAttribute('aria-label', 'Cart, empty');
  174 | 
  175 |     const cart_has_removed = page.locator('.removed_cart_item');
  176 |     await expect(cart_has_removed).toHaveCount(1);
  177 |     await expect(cart_has_removed).toBeEmpty();
  178 | });
  179 | 
  180 | Then('I click on Remove button for in front of each product', async ({page}) => {
  181 |     // Step: And I click on Remove button for in front of each product
  182 |     // From: tests\BDD\features\cart.feature:51:5
  183 |     const cartItems = page.locator('[data-test="inventory-item"]');
  184 | 
  185 |     for (let i = 0; i < products_to_added.length; i++) {
  186 |         const cartItem = cartItems.nth(i);
  187 |         const remove = cartItem.locator('.btn.btn_secondary.btn_small.cart_button');
> 188 |         await remove.click();
      |                      ^ Error: locator.click: Test timeout of 30000ms exceeded.
  189 |         console.log('product - ', products_to_added[i], ' was deleted');
  190 |     }
  191 | });
  192 | 
  193 | Then('All products should be deleted and The cart should be empty', async ({page}) => {
  194 |     // Step: Then All products should be deleted and The cart should be empty
  195 |     // From: tests\BDD\features\cart.feature:52:5
  196 |     const cartBadge = page.locator('.shopping_cart_badge');
  197 |     await expect(cartBadge).not.toBeVisible();
  198 |     await expect(cartBadge).toHaveCount(0);
  199 | 
  200 |     const cartLink = page.locator('.shopping_cart_link');
  201 |     await expect(cartLink).toBeVisible();
  202 |     await expect(cartLink).toHaveCount(1);
  203 |     await expect(cartLink).toHaveAttribute('aria-label', 'Cart, empty');
  204 | 
  205 |     const cart_has_removed = page.locator('.removed_cart_item');
  206 |     await expect(cart_has_removed).toHaveCount(4);
  207 |     await expect(cart_has_removed).toBeEmpty();
  208 | });
```