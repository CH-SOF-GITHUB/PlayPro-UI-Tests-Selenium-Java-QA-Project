# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: ..\.features-gen\tests\BDD\features\inventory.feature.spec.js >> Swag Labs Inventory >> Products are displayed sorted by name (Z to A)
- Location: .features-gen\tests\BDD\features\inventory.feature.spec.js:32:3

# Error details

```
Error: expect(locator).toHaveText(expected) failed

Locator:  locator('[data-test="product-sort-container"]').locator('option:checked')
Expected: "Name (Z to A)"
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
  36  |     const cartLink = page.locator('[data-test="shopping-cart-link"]');
  37  |     await expect(cartLink).toBeVisible();
  38  |     await expect(cartLink).toHaveCount(1);
  39  | });
  40  | 
  41  | Then('the product catalog should display {int} products', async ({page}, count: number) => {
  42  |     // Step: And the product catalog should display 6 products
  43  |     await expect(page.locator('[data-test="inventory-item"]')).toHaveCount(count);
  44  | });
  45  | 
  46  | Then('each product should show a name, description, price, image and an {string} button', async ({page}, arg: string) => {
  47  |     // Step: And each product should show a name, description, price, image and an "Add to cart" button
  48  |     const listOfProds = page.locator('[data-test="inventory-item"]');
  49  |     const count = await listOfProds.count();
  50  |     expect(count).toBeGreaterThan(0);
  51  | 
  52  |     for (let i = 0; i < count; i++) {
  53  |         const prod = listOfProds.nth(i);
  54  |         const name = prod.locator('[data-test="inventory-item-name"]');
  55  |         await expect(name).toBeVisible();
  56  |         await expect(name).not.toBeEmpty();
  57  | 
  58  |         const desc = prod.locator('[data-test="inventory-item-desc"]');
  59  |         await expect(desc).toBeVisible();
  60  |         await expect(desc).not.toBeEmpty();
  61  | 
  62  |         const price = prod.locator('[data-test="inventory-item-price"]');
  63  |         await expect(price).toBeVisible();
  64  |         await expect(price).toHaveText(/^\$\d+\.\d{2}$/);
  65  | 
  66  |         const image = prod.locator('img.inventory_item_img');
  67  |         await expect(image).toBeVisible();
  68  |         await expect(image).toHaveAttribute('src', /.+/);
  69  | 
  70  |         const button = prod.getByRole('button', {name: arg});
  71  |         await expect(button).toBeVisible();
  72  |         await expect(button).toHaveCount(1);
  73  |     }
  74  | });
  75  | 
  76  | Then('the cart badge should not be visible', async ({page}) => {
  77  |     // Step: And the cart badge should not be visible
  78  |     await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveCount(0);
  79  | });
  80  | 
  81  | Then('each product should display the expected name, description, price, image and an {string} button', async ({page}, arg: string) => {
  82  |     // Step: And each product should display the expected name, description, price, image and an "Add to cart" button
  83  |     const products = page.locator('[data-test="inventory-item"]');
  84  |     await expect(products).toHaveCount(expectedProducts.length);
  85  | 
  86  |     for (let i = 0; i < expectedProducts.length; i++) {
  87  |         const prod = products.nth(i);
  88  |         await expect(prod).toHaveCount(1);
  89  | 
  90  |         const name = prod.locator('[data-test="inventory-item-name"]');
  91  |         const desc = prod.locator('[data-test="inventory-item-desc"]');
  92  |         const price = prod.locator('[data-test="inventory-item-price"]');
  93  | 
  94  |         console.log("Product : ", (i + 1), " has name : ", await name.innerHTML(), " and price : ", await price.innerText());
  95  | 
  96  |         await expect(name).toHaveText(expectedProducts[i].name);
  97  |         await expect(desc).toHaveText(expectedProducts[i].description);
  98  |         await expect(price).toHaveText(expectedProducts[i].price);
  99  | 
  100 |         const button = prod.getByRole('button', {name: 'Add to cart'});
  101 |         await expect(button).toBeVisible();
  102 |         await expect(button).toHaveText(arg);
  103 |     }
  104 | });
  105 | 
  106 | Then('the sort option {string} should be selected by default', async ({page}, option: string) => {
  107 |     // Step: And the sort option "Name (A to Z)" should be selected by default
  108 |     const sortedOption1 = page.locator('[data-test="product-sort-container"]');
  109 |     await expect(sortedOption1.locator("option:checked")).toHaveText(option);
  110 |     const sortedActive = page.locator('[data-test="active-option"]');
  111 |     await expect(sortedActive).toHaveText(option);
  112 | });
  113 | 
  114 | 
  115 | Then('the product names should be sorted in ascending order', async ({page}) => {
  116 |     // Step: And the product names should be sorted in ascending order
  117 |     const currentProds = page.locator('[data-test="inventory-item"]');
  118 | 
  119 |     for (let i = 0; i < ascending_products_order.length; i++) {
  120 |         const prod = currentProds.nth(i);
  121 | 
  122 |         const currentName = await prod.locator('[data-test="inventory-item-name"]').innerText();
  123 | 
  124 |         console.log("Product - ", (i + 1), " is : ", currentName);
  125 | 
  126 |         expect(currentName).toEqual(ascending_products_order[i]);
  127 | 
  128 |         console.log("Ascending product - ", (i + 1), " is : ", ascending_products_order[i]);
  129 |     }
  130 | });
  131 | 
  132 | Then('the sort option {string} should be selected', async ({page}, option: string) => {
  133 |     // Step: And the sort option "Name (Z to A)" should be selected
  134 |     // From: tests\BDD\features\inventory.feature:35:5
  135 |     const sortedOption2 = page.locator('[data-test="product-sort-container"]');
> 136 |     await expect(sortedOption2.locator("option:checked")).toHaveText(option);
      |                                                           ^ Error: expect(locator).toHaveText(expected) failed
  137 |     const sortedActive = page.locator('[data-test="active-option"]');
  138 |     await expect(sortedActive).toHaveText(option);
  139 | });
  140 | 
  141 | Then('the product names should be sorted in descending order', async ({page}) => {
  142 |     // Step: And the product names should be sorted in descending order
  143 |     // From: tests\BDD\features\inventory.feature:36:5
  144 |     const currentProds = page.locator('[data-test="inventory-item"]');
  145 | 
  146 |     for (let i = 0; i < descending_products_order.length; i++) {
  147 |         const prod = currentProds.nth(i);
  148 | 
  149 |         const currentName = await prod.locator('[data-test="inventory-item-name"]').innerText();
  150 | 
  151 |         console.log("Product - ", (i + 1), " is : ", currentName);
  152 | 
  153 |         expect(currentName).toEqual(descending_products_order[i]);
  154 | 
  155 |         console.log("Descending product - ", (i + 1), " is : ", descending_products_order[i]);
  156 |     }
  157 | });
```