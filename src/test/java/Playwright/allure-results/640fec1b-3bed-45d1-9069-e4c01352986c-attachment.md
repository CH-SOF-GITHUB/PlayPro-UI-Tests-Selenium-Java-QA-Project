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

Expected: "Sauce Labs Onesie"
Received: {"_apiName": "Locator", "_frame": {"_guid": "frame@9aa1945d80d9d6c4f34592306564370a", "_type": "Frame"}, "_selector": "[data-test=\"inventory-item\"] >> .cart_item_label >> .inventory-item-name", Symbol(nodejs.util.inspect.custom): [Function anonymous]}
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
  52 |     const cartQte = cartItems.locator('.cart_quantity');
  53 |     expect(parseInt(await cartQte.innerText(), 10)).toBe(1);
  54 | 
  55 |     const cart_item_label = cartItems.locator('.cart_item_label');
  56 | 
  57 |     const cartItemName = cart_item_label.locator('.inventory-item-name');
  58 |     expect(cartItemName).toBe('Sauce Labs Onesie');
  59 | 
  60 |     const cartItemDesc = await cart_item_label.locator('.inventory_item_desc').innerText();
  61 |     expect(cartItemDesc).toBe('Rib snap infant onesie for the junior automation engineer in development. Reinforced 3-snap bottom closure, two-needle hemmed sleeved and bottom won\'t unravel.');
  62 | 
  63 |     const cartItemPrice = await cart_item_label.locator('.item_pricebar').innerText();
  64 |     expect(cartItemPrice).toBe('$7.99');
  65 | 
> 66 |     const continueBtn = page.getByRole('button', {name: 'Continue Shopping'});
     |                                   ^ Error: expect(received).toBe(expected) // Object.is equality
  67 |     await expect(continueBtn).toBeVisible();
  68 |     await expect(continueBtn).toHaveCount(1);
  69 | 
  70 |     const checkoutBtn = page.getByRole('button', {name: 'Checkout'});
  71 |     await expect(checkoutBtn).toBeVisible();
  72 |     await expect(checkoutBtn).toHaveCount(1);
  73 | });
```