# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: ..\.features-gen\tests\BDD\features\inventory.feature.spec.js >> Swag Labs Inventory >> Display informations of all products correctly
- Location: .features-gen\tests\BDD\features\inventory.feature.spec.js:17:3

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: "Sauce Labs Backpack"
Received: Promise {}
```

# Test source

```ts
  1  | ﻿import {expect} from "@playwright/test";
  2  | import {createBdd} from "playwright-bdd";
  3  | import expectedProducts from '../../SwagLabs/Product-Data/products.json';
  4  | 
  5  | const {Then} = createBdd();
  6  | 
  7  | Then('the inventory page header should display the logo, menu button and cart link', async ({page}) => {
  8  |     // Step: And the inventory page header should display the logo, menu button and cart link
  9  |     const catalogLogo = page.locator('.app_logo');
  10 |     await expect(catalogLogo).toBeVisible();
  11 |     await expect(catalogLogo).toHaveCount(1);
  12 |     await expect(catalogLogo).toHaveText('Swag Labs');
  13 | 
  14 |     const menuButton = page.locator('#react-burger-menu-btn');
  15 |     await expect(menuButton).toBeVisible();
  16 |     await expect(menuButton).toHaveCount(1);
  17 | 
  18 |     const cartLink = page.locator('[data-test="shopping-cart-link"]');
  19 |     await expect(cartLink).toBeVisible();
  20 |     await expect(cartLink).toHaveCount(1);
  21 | });
  22 | 
  23 | Then('the product catalog should display {int} products', async ({page}, count: number) => {
  24 |     // Step: And the product catalog should display 6 products
  25 |     await expect(page.locator('[data-test="inventory-item"]')).toHaveCount(count);
  26 | });
  27 | 
  28 | Then('each product should show a name, description, price, image and an {string} button', async ({page}, arg: string) => {
  29 |     // Step: And each product should show a name, description, price, image and an "Add to cart" button
  30 |     const listOfProds = page.locator('[data-test="inventory-item"]');
  31 |     const count = await listOfProds.count();
  32 |     expect(count).toBeGreaterThan(0);
  33 | 
  34 |     for (let i = 0; i < count; i++) {
  35 |         const prod = listOfProds.nth(i);
  36 |         const name = prod.locator('[data-test="inventory-item-name"]');
  37 |         await expect(name).toBeVisible();
  38 |         await expect(name).not.toBeEmpty();
  39 | 
  40 |         const desc = prod.locator('[data-test="inventory-item-desc"]');
  41 |         await expect(desc).toBeVisible();
  42 |         await expect(desc).not.toBeEmpty();
  43 | 
  44 |         const price = prod.locator('[data-test="inventory-item-price"]');
  45 |         await expect(price).toBeVisible();
  46 |         await expect(price).toHaveText(/^\$\d+\.\d{2}$/);
  47 | 
  48 |         const image = prod.locator('img.inventory_item_img');
  49 |         await expect(image).toBeVisible();
  50 |         await expect(image).toHaveAttribute('src', /.+/);
  51 | 
  52 |         const button = prod.getByRole('button', {name: arg});
  53 |         await expect(button).toBeVisible();
  54 |         await expect(button).toHaveCount(1);
  55 |     }
  56 | });
  57 | 
  58 | Then('the sort option {string} should be selected by default', async ({page}, option: string) => {
  59 |     // Step: And the sort option "Name (A to Z)" should be selected by default
  60 |     const sortSelect = page.locator('[data-test="product-sort-container"]');
  61 |     await expect(sortSelect).toBeVisible();
  62 |     await expect(sortSelect.locator('option:checked')).toHaveText(option);
  63 | });
  64 | 
  65 | Then('the cart badge should not be visible', async ({page}) => {
  66 |     // Step: And the cart badge should not be visible
  67 |     await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveCount(0);
  68 | });
  69 | 
  70 | 
  71 | Then('each product should display the expected name, description, price, image and an {string} button', async ({page}, arg: string) => {
  72 |     // Step: And each product should display the expected name, description, price, image and an "Add to cart" button
  73 |     // From: tests\BDD\features\inventory.feature:20:5
  74 |     const products = page.locator('[data-test="inventory-item"]');
  75 |     await expect(products).toHaveCount(expectedProducts.length);
  76 | 
  77 |     for (let i = 0; i < expectedProducts.length; i++) {
  78 |             const prod = products.nth(i);
  79 |             const name = prod.locator('[data-test="inventory-item-name"]').innerText();
  80 |             const desc = prod.locator('[data-test="inventory-item-desc"]').innerText();
  81 |             const price = prod.locator('[data-test="inventory-item-price"]').innerText();
  82 | 
  83 |             console.log("Product ", (i + 1), " - name : ", name);
  84 |             console.log("Product ", (i + 1), " - description : ", desc);
  85 |             console.log("Product ", (i + 1), " - price : ", price);
  86 | 
  87 |             expect(name).toBe(expectedProducts[i].name);
> 88 |             expect(desc).toBe(expectedProducts[i].description);
     |                             ^ Error: expect(received).toBe(expected) // Object.is equality
  89 |             expect(price).toBe(expectedProducts[i].price);
  90 | 
  91 |             const button = prod.getByRole('button', {name: arg});
  92 |             await expect(button).toBeVisible();
  93 |             await expect(button).toHaveText('Add to cart');
  94 |     }
  95 | 
  96 | });
```