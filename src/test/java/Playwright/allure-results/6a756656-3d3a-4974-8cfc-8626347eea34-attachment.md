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

Locator:  locator('.shopping_cart_badge')
Expected: "1"
Received: "4"
Timeout:  5000ms

Call log:
  - Expect "toHaveText" locator('.shopping_cart_badge') with timeout 5000ms
  - waiting for locator('.shopping_cart_badge')
    14 × locator resolved to <span class="shopping_cart_badge" data-test="shopping-cart-badge">4</span>
       - unexpected value "4"

```

```yaml
- text: "4"
```

# Test source

```ts
  1   | import {expect} from "@playwright/test";
  2   | import {createBdd} from "playwright-bdd";
  3   | 
  4   | const {When, Then} = createBdd();
  5   | 
  6   | const products_to_added = [
  7   |     "Sauce Labs Bolt T-Shirt",
  8   |     "Sauce Labs Onesie",
  9   |     "Sauce Labs Bike Light",
  10  |     "Test.allTheThings() T-Shirt (Red)"
  11  | ]
  12  | 
  13  | When('I add any product from the inventory page', async ({page}) => {
  14  |     // Step: And I add any product from the inventory page
  15  |     // From: tests\BDD\features\cart.feature:11:5
  16  |     const singleProd = page.locator('[data-test="inventory-item"]', {hasText: 'Sauce Labs Onesie'});
  17  |     const addToCartBtn = singleProd.getByRole('button', {name: 'Add to cart'});
  18  |     await addToCartBtn.click();
  19  | });
  20  | 
  21  | Then('The cart badge account should be incremented', async ({page}) => {
  22  |     // Step: Then The cart badge account should be incremented
  23  |     // From: tests\BDD\features\cart.feature:12:5
  24  |     const cartBadge = page.locator('.shopping_cart_badge');
  25  |     await expect(cartBadge).toBeVisible();
  26  |     await expect(cartBadge).toHaveCount(1);
  27  |     await expect(cartBadge).toHaveText("1");
  28  | 
  29  |     const cartLink = page.locator('.shopping_cart_link');
  30  |     await expect(cartLink).toBeVisible();
> 31  |     await expect(cartLink).toHaveCount(1);
      |                                      ^ Error: expect(locator).toHaveText(expected) failed
  32  |     await expect(cartLink).toHaveAttribute('aria-label', 'Cart, 1 items');
  33  | });
  34  | 
  35  | When('I click on the cart link', async ({page}) => {
  36  |     // Step: And I click on the cart link
  37  |     // From: tests\BDD\features\cart.feature:13:5
  38  |     const cartLink = page.locator('.shopping_cart_link');
  39  |     await expect(cartLink).toBeVisible();
  40  |     await expect(cartLink).toHaveCount(1);
  41  |     await cartLink.click();
  42  | });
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
  109 |     console.log('The cart should be contain the products already added');
  110 | });
```