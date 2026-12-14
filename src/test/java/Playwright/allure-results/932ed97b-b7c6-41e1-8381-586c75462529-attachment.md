# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: ..\.features-gen\tests\BDD\features\cart.feature.spec.js >> Swag Labs Cart >> Add new product
- Location: .features-gen\tests\BDD\features\cart.feature.spec.js:6:3

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: "Sauce Labs Bike Light"
Received: {"_apiName": "Locator", "_frame": {"_guid": "frame@a58d61fda02806d35e204743f6347338", "_type": "Frame"}, "_selector": "[data-test=\"inventory-item\"] >> [data-test=\"inventory-item-name\"]", Symbol(nodejs.util.inspect.custom): [Function anonymous]}
```

# Test source

```ts
  1  | import {expect} from "@playwright/test";
  2  | import {createBdd} from "playwright-bdd";
  3  | 
  4  | const {When, Then} = createBdd();
  5  | 
  6  | When('I add any product from the inventory page', async ({page}) => {
  7  |     // Step: And I add any product from the inventory page
  8  |     // From: tests\BDD\features\cart.feature:11:5
  9  |     const singleProd = page.locator('[data-test="inventory-item"]', {hasText: 'Sauce Labs Onesie'});
  10 |     const addToCartBtn = singleProd.getByRole('button', {name: 'Add to cart'});
  11 |     await addToCartBtn.click();
  12 | });
  13 | 
  14 | Then('The cart badge account should be incremented', async ({page}) => {
  15 |     // Step: Then The cart badge account should be incremented
  16 |     // From: tests\BDD\features\cart.feature:12:5
  17 |     const cartBadge = page.locator('.shopping_cart_badge');
  18 |     await expect(cartBadge).toBeVisible();
  19 |     await expect(cartBadge).toHaveCount(1);
  20 |     await expect(cartBadge).toHaveText("1");
  21 | 
  22 |     const cartLink = page.locator('.shopping_cart_link');
  23 |     await expect(cartLink).toBeVisible();
  24 |     await expect(cartLink).toHaveCount(1);
  25 |     await expect(cartLink).toHaveAttribute('aria-label', 'Cart, 1 items');
  26 | });
  27 | 
  28 | When('I click on the cart link', async ({page}) => {
  29 |     // Step: And I click on the cart link
  30 |     // From: tests\BDD\features\cart.feature:13:5
  31 |     const cartLink = page.locator('.shopping_cart_link');
  32 |     await expect(cartLink).toBeVisible();
  33 |     await expect(cartLink).toHaveCount(1);
  34 |     await cartLink.click();
  35 | });
  36 | 
  37 | Then('I should be redirected to the cart page', async ({page}) => {
  38 |     // Step: Then I should be redirected to the cart page
  39 |     // From: tests\BDD\features\cart.feature:14:5
  40 |     await expect(page).toHaveURL('https://www.saucedemo.com/cart.html');
  41 | });
  42 | 
  43 | Then('The cart should be contain the product already added', async ({page}) => {
  44 |     // Step: And The cart should be contained the product already added
  45 |     // From: tests\BDD\features\cart.feature:15:5
  46 |     const cartTitle = page.locator('.title');
  47 |     await expect(cartTitle).toHaveText('Your Cart');
  48 | 
  49 |     const cartItems = page.locator('[data-test="inventory-item"]');
  50 |     await expect(cartItems).toHaveCount(1);
  51 | 
  52 |     const cartQte = cartItems.locator('[data-test="item-quantity"]');
  53 |     expect(parseInt(await cartQte.innerText(), 10)).toBe(1);
  54 | 
  55 |     //const cart_item_label = cartItems.locator('.cart_item_label');
  56 | 
  57 |     const cartItemName = cartItems.locator('[data-test="inventory-item-name"]');
  58 |     expect(cartItemName).toBe('Sauce Labs Bike Light');
  59 | 
  60 |     const cartItemDesc = await cartItems.locator('[data-test="inventory-item-desc"]').innerText();
  61 |     expect(cartItemDesc).toBe('A red light isn\'t the desired state in testing but it sure helps when riding your bike at night. Water-resistant with 3 lighting modes, 1 AAA battery included.');
  62 | 
  63 |     const cartItemPrice = await cartItems.locator('[data-test="inventory-item-price"]').innerText();
  64 |     expect(cartItemPrice).toBe('$9.99');
  65 | 
  66 |     const continueBtn = page.locator('[data-test="continue-shopping"]');
  67 |     await expect(continueBtn).toBeVisible();
> 68 |     await expect(continueBtn).toHaveCount(1);
     |                                   ^ Error: expect(received).toBe(expected) // Object.is equality
  69 | 
  70 |     const checkoutBtn = page.getByRole('button', {name: 'Checkout'});
  71 |     await expect(checkoutBtn).toBeVisible();
  72 |     await expect(checkoutBtn).toHaveCount(1);
  73 | });
```