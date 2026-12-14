# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: ..\.features-gen\tests\BDD\features\cart.feature.spec.js >> Swag Labs Cart >> Add multiple products
- Location: .features-gen\tests\BDD\features\cart.feature.spec.js:17:3

# Error details

```
Error: expect(locator).toHaveText(expected) failed

Locator: locator('[data-test="inventory-item"]').locator('.btn.btn_secondary.btn_small.cart_button')
Expected: "['Remove', 'Remove', 'Remove', 'Remove']"
Error: strict mode violation: locator('[data-test="inventory-item"]').locator('.btn.btn_secondary.btn_small.cart_button') resolved to 4 elements:
    1) <button id="remove-sauce-labs-bolt-t-shirt" name="remove-sauce-labs-bolt-t-shirt" data-test="remove-sauce-labs-bolt-t-shirt" class="btn btn_secondary btn_small cart_button">Remove</button> aka locator('[data-test="remove-sauce-labs-bolt-t-shirt"]')
    2) <button id="remove-sauce-labs-onesie" name="remove-sauce-labs-onesie" data-test="remove-sauce-labs-onesie" class="btn btn_secondary btn_small cart_button">Remove</button> aka locator('[data-test="remove-sauce-labs-onesie"]')
    3) <button id="remove-sauce-labs-bike-light" name="remove-sauce-labs-bike-light" data-test="remove-sauce-labs-bike-light" class="btn btn_secondary btn_small cart_button">Remove</button> aka locator('[data-test="remove-sauce-labs-bike-light"]')
    4) <button id="remove-test.allthethings()-t-shirt-(red)" class="btn btn_secondary btn_small cart_button" name="remove-test.allthethings()-t-shirt-(red)" data-test="remove-test.allthethings()-t-shirt-(red)">Remove</button> aka locator('[data-test="remove-test.allthethings()-t-shirt-(red)"]')

Call log:
  - Expect "toHaveText" locator('[data-test="inventory-item"]').locator('.btn.btn_secondary.btn_small.cart_button') with timeout 5000ms
  - waiting for locator('[data-test="inventory-item"]').locator('.btn.btn_secondary.btn_small.cart_button')

```

# Test source

```ts
  43  | 
  44  | Then('I should be redirected to the cart page', async ({page}) => {
  45  |     // Step: Then I should be redirected to the cart page
  46  |     // From: tests\BDD\features\cart.feature:14:5
  47  |     await expect(page).toHaveURL('https://www.saucedemo.com/cart.html');
  48  | });
  49  | 
  50  | Then('The cart should be contain the product already added', async ({page}) => {
  51  |     // Step: And The cart should be contained the product already added
  52  |     // From: tests\BDD\features\cart.feature:15:5
  53  |     const cartTitle = page.locator('.title');
  54  |     await expect(cartTitle).toHaveText('Your Cart');
  55  | 
  56  |     const cartItems = page.locator('[data-test="inventory-item"]');
  57  |     await expect(cartItems).toHaveCount(1);
  58  | 
  59  |     const cartProdQte = cartItems.locator('[data-test="item-quantity"]');
  60  |     expect(parseInt(await cartProdQte.innerText())).toBe(1);
  61  | 
  62  |     const cartProdName = cartItems.locator('[data-test="inventory-item-name"]');
  63  |     await expect(cartProdName).toHaveText('Sauce Labs Onesie');
  64  | 
  65  |     const cartProdDesc = cartItems.locator('[data-test="inventory-item-desc"]');
  66  |     await expect(cartProdDesc).toHaveText("Rib snap infant onesie for the junior automation engineer in development. Reinforced 3-snap bottom closure, two-needle hemmed sleeved and bottom won't unravel.");
  67  | 
  68  |     const cartProdPrice = cartItems.locator('[data-test="inventory-item-price"]');
  69  |     await expect(cartProdPrice).toHaveText('$7.99');
  70  | 
  71  |     const continueBtn = page.getByRole('button', {name: 'Continue Shopping'});
  72  |     await expect(continueBtn).toBeVisible();
  73  |     await expect(continueBtn).toHaveCount(1);
  74  | 
  75  |     const checkoutBtn = page.getByRole('button', {name: 'Checkout'});
  76  |     await expect(checkoutBtn).toBeVisible();
  77  |     await expect(checkoutBtn).toHaveCount(1);
  78  | });
  79  | 
  80  | Then('I add multiple products from the inventory page', async ({page}) => {
  81  |     // Step: And I add multiple products from the inventory page
  82  |     // From: tests\BDD\features\cart.feature:23:5
  83  |     for (let i = 0; i < products_to_added.length; i++) {
  84  |         const prod = page.locator('[data-test="inventory-item"]', {hasText: products_to_added[i]}).getByRole('button', {name: 'Add to cart'});
  85  |         await prod.click();
  86  | 
  87  |         console.log("Product ", `\`${products_to_added[i]}\` is added to cart`);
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
> 143 |     await expect(CartRemoveBtn).toHaveText("['Remove', 'Remove', 'Remove', 'Remove']");
      |                                          ^ Error: expect(locator).toHaveText(expected) failed
  144 |     //
  145 |     const continueBtn = page.getByRole('button', {name: 'Continue Shopping'});
  146 |     await expect(continueBtn).toBeVisible();
  147 |     await expect(continueBtn).toHaveCount(1);
  148 |     //
  149 |     const checkoutBtn = page.getByRole('button', {name: 'Checkout'});
  150 |     await expect(checkoutBtn).toBeVisible();
  151 |     await expect(checkoutBtn).toHaveCount(1);
  152 | });
```