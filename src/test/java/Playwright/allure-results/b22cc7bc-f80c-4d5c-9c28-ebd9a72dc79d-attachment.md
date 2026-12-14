# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: ..\.features-gen\tests\BDD\features\inventory.feature.spec.js >> Swag Labs Inventory >> Products are displayed sorted by name (A to Z)
- Location: .features-gen\tests\BDD\features\inventory.feature.spec.js:24:3

# Error details

```
Error: expect(locator).toHaveText(expected) failed

Locator:  locator('[data-test="product-sort-container"]').locator('option:checked')
Expected: "az"
Received: "Name (A to Z)"
Timeout:  5000ms

Call log:
  - Expect "toHaveText" locator('[data-test="product-sort-container"]').locator('option:checked') with timeout 5000ms
  - waiting for locator('[data-test="product-sort-container"]').locator('option:checked')
    13 × locator resolved to <option value="az">Name (A to Z)</option>
       - unexpected value "Name (A to Z)"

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
  1   | ﻿import {expect} from "@playwright/test";
  2   | import {createBdd} from "playwright-bdd";
  3   | import expectedProducts from '../../SwagLabs/Product-Data/products.json';
  4   | 
  5   | const {Then} = createBdd();
  6   | 
  7   | const ascending_products_order = [
  8   |     "Sauce Labs Backpack",
  9   |     "Sauce Labs Bike Light",
  10  |     "Sauce Labs Bolt T-Shirt",
  11  |     "Sauce Labs Fleece Jacket",
  12  |     "Sauce Labs Onesie",
  13  |     "Test.allTheThings() T-Shirt (Red)"
  14  | ]
  15  | 
  16  | Then('the inventory page header should display the logo, menu button and cart link', async ({page}) => {
  17  |     // Step: And the inventory page header should display the logo, menu button and cart link
  18  |     const catalogLogo = page.locator('.app_logo');
  19  |     await expect(catalogLogo).toBeVisible();
  20  |     await expect(catalogLogo).toHaveCount(1);
  21  |     await expect(catalogLogo).toHaveText('Swag Labs');
  22  | 
  23  |     const menuButton = page.locator('#react-burger-menu-btn');
  24  |     await expect(menuButton).toBeVisible();
  25  |     await expect(menuButton).toHaveCount(1);
  26  | 
  27  |     const cartLink = page.locator('[data-test="shopping-cart-link"]');
  28  |     await expect(cartLink).toBeVisible();
  29  |     await expect(cartLink).toHaveCount(1);
  30  | });
  31  | 
  32  | Then('the product catalog should display {int} products', async ({page}, count: number) => {
  33  |     // Step: And the product catalog should display 6 products
  34  |     await expect(page.locator('[data-test="inventory-item"]')).toHaveCount(count);
  35  | });
  36  | 
  37  | Then('each product should show a name, description, price, image and an {string} button', async ({page}, arg: string) => {
  38  |     // Step: And each product should show a name, description, price, image and an "Add to cart" button
  39  |     const listOfProds = page.locator('[data-test="inventory-item"]');
  40  |     const count = await listOfProds.count();
  41  |     expect(count).toBeGreaterThan(0);
  42  | 
  43  |     for (let i = 0; i < count; i++) {
  44  |         const prod = listOfProds.nth(i);
  45  |         const name = prod.locator('[data-test="inventory-item-name"]');
  46  |         await expect(name).toBeVisible();
  47  |         await expect(name).not.toBeEmpty();
  48  | 
  49  |         const desc = prod.locator('[data-test="inventory-item-desc"]');
  50  |         await expect(desc).toBeVisible();
  51  |         await expect(desc).not.toBeEmpty();
  52  | 
  53  |         const price = prod.locator('[data-test="inventory-item-price"]');
  54  |         await expect(price).toBeVisible();
  55  |         await expect(price).toHaveText(/^\$\d+\.\d{2}$/);
  56  | 
  57  |         const image = prod.locator('img.inventory_item_img');
  58  |         await expect(image).toBeVisible();
  59  |         await expect(image).toHaveAttribute('src', /.+/);
  60  | 
  61  |         const button = prod.getByRole('button', {name: arg});
  62  |         await expect(button).toBeVisible();
  63  |         await expect(button).toHaveCount(1);
  64  |     }
  65  | });
  66  | 
  67  | Then('the cart badge should not be visible', async ({page}) => {
  68  |     // Step: And the cart badge should not be visible
  69  |     await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveCount(0);
  70  | });
  71  | 
  72  | Then('each product should display the expected name, description, price, image and an {string} button', async ({page}, arg: string) => {
  73  |     // Step: And each product should display the expected name, description, price, image and an "Add to cart" button
  74  |     const products = page.locator('[data-test="inventory-item"]');
  75  |     await expect(products).toHaveCount(expectedProducts.length);
  76  | 
  77  |     for (let i = 0; i < expectedProducts.length; i++) {
  78  |         const prod = products.nth(i);
  79  |         await expect(prod).toHaveCount(1);
  80  | 
  81  |         const name = prod.locator('[data-test="inventory-item-name"]');
  82  |         const desc = prod.locator('[data-test="inventory-item-desc"]');
  83  |         const price = prod.locator('[data-test="inventory-item-price"]');
  84  | 
  85  |         console.log("Product : ", (i + 1), " has name : ", await name.innerHTML(), " and price : ", await price.innerText());
  86  | 
  87  |         await expect(name).toHaveText(expectedProducts[i].name);
  88  |         await expect(desc).toHaveText(expectedProducts[i].description);
  89  |         await expect(price).toHaveText(expectedProducts[i].price);
  90  | 
  91  |         const button = prod.getByRole('button', {name: 'Add to cart'});
  92  |         await expect(button).toBeVisible();
  93  |         await expect(button).toHaveText(arg);
  94  |     }
> 95  | });
      |                                                                    ^ Error: expect(locator).toHaveText(expected) failed
  96  | 
  97  | Then('the sort option {string} should be selected by default', async ({page}, option: string) => {
  98  |     // Step: And the sort option "Name (A to Z)" should be selected by default
  99  |     const sortedOption1 = page.locator('[data-test="product-sort-container"]');
  100 |     await expect(sortedOption1.locator("option:checked")).toHaveText(option);
  101 |     await expect(sortedOption1.locator("option:checked")).toHaveText('az');
  102 | });
  103 | 
  104 | 
  105 | Then('the product names should be sorted in ascending order', async ({page}) => {
  106 |     // Step: And the product names should be sorted in ascending order
  107 |     const currentProds = page.locator('[data-test="inventory-item"]');
  108 | 
  109 |     for(let i = 0; i < ascending_products_order.length; i++) {
  110 |         const prod = currentProds.nth(i);
  111 | 
  112 |         const currentName = prod.locator('[data-test="inventory-item-name"]').innerText();
  113 | 
  114 |         console.log("Product - ", (i+1), " is : ", currentName);
  115 | 
  116 |         expect(currentName).toEqual(ascending_products_order[i]);
  117 |     }
  118 | });
```