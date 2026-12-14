# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: ..\.features-gen\tests\BDD\features\inventory.feature.spec.js >> Swag Labs Inventory >> Details of each product
- Location: .features-gen\tests\BDD\features\inventory.feature.spec.js:77:3

# Error details

```
Error: locator.click: Target page, context or browser has been closed
Call log:
  - waiting for locator('[data-test="inventory-item"]').nth(1).locator('[data-test="inventory-item-name"]')

```

# Test source

```ts
  169 |         const prod = currentProds.nth(i);
  170 | 
  171 |         const currentName = await prod.locator('[data-test="inventory-item-name"]').innerText();
  172 | 
  173 |         console.log("Product - ", (i + 1), " is : ", currentName);
  174 | 
  175 |         expect(currentName).toEqual(descending_products_order[i]);
  176 | 
  177 |         console.log("Descending product - ", (i + 1), " is : ", descending_products_order[i]);
  178 |     }
  179 | });
  180 | 
  181 | Then('the product prices should be sorted in ascending order', async ({page}) => {
  182 |     // Step: And the product prices should be sorted in ascending order
  183 |     // From: tests\BDD\features\inventory.feature:43:5
  184 |     const currentProds = page.locator('[data-test="inventory-item"]');
  185 | 
  186 |     for (let i = 0; i < ascending_prices_order.length; i++) {
  187 |         const prod = currentProds.nth(i);
  188 | 
  189 |         const currentPrice = await prod.locator('[data-test="inventory-item-price"]').innerText();
  190 | 
  191 |         console.log("Price of product - ", (i + 1), " is : ", currentPrice);
  192 | 
  193 |         expect(currentPrice).toEqual(ascending_prices_order[i]);
  194 | 
  195 |         console.log("Ascending price of product - ", (i + 1), " is : ", ascending_prices_order[i]);
  196 |     }
  197 | });
  198 | 
  199 | Then('the product prices should be sorted in descending order', async ({page}) => {
  200 |     // Step: And the product prices should be sorted in descending order
  201 |     // From: tests\BDD\features\inventory.feature:52:5
  202 |     const currentProds = page.locator('[data-test="inventory-item"]');
  203 | 
  204 |     for (let i = 0; i < descending_prices_order.length; i++) {
  205 |         const prod = currentProds.nth(i);
  206 | 
  207 |         const currentPrice = await prod.locator('[data-test="inventory-item-price"]').innerText();
  208 | 
  209 |         console.log("Price of product - ", (i + 1), " is : ", currentPrice);
  210 | 
  211 |         expect(currentPrice).toEqual(descending_prices_order[i]);
  212 | 
  213 |         console.log("Descending price of product - ", (i + 1), " is : ", descending_prices_order[i]);
  214 |     }
  215 | });
  216 | 
  217 | Then('The footer copy should display the exact text {string}', async ({page}, copy: string) => {
  218 |     // Step: And The footer copy should display the exact text "© 2026 Sauce Labs. All Rights Reserved. Terms of Service | Privacy Policy"
  219 |     // From: tests\BDD\features\inventory.feature:59:5
  220 |     const footer = page.locator('.footer');
  221 | 
  222 |     const actual_copy_footer = await footer.locator('.footer_copy').innerText();
  223 | 
  224 |     expect(actual_copy_footer).toEqual(copy);
  225 | });
  226 | 
  227 | Then('each social link should have to the exact text', async ({page}) => {
  228 |     // Step: And each social link should redirect to the exact page by url
  229 |     // From: tests\BDD\features\inventory.feature:66:5
  230 |     const social_x = page.getByRole('link', {name: 'X'});
  231 | 
  232 |     const social_facebook = page.getByRole('link', {name: 'Facebook'});
  233 | 
  234 |     const social_linkedin = page.getByRole('link', {name: 'LinkedIn'});
  235 | 
  236 |     console.log("social x link : ", await social_x.innerText());
  237 |     console.log("social facebook link : ", await social_facebook.innerText());
  238 |     console.log("social linkedin link : ", await social_linkedin.innerText());
  239 | });
  240 | 
  241 | Then('each social link should redirect to the exact page', async ({page, context}) => {
  242 |     // Step: And each social link should redirect to the exact page
  243 |     const expectedLinks = [
  244 |         {name: 'X', url: /x\.com\/saucelabs/},
  245 |         {name: 'Facebook', url: /facebook\.com\/saucelabs/},
  246 |         {name: 'LinkedIn', url: /linkedin\.com\/company\/sauce-labs/},
  247 |     ];
  248 | 
  249 |     for (const social of expectedLinks) {
  250 |         const [newPage] = await Promise.all([
  251 |             context.waitForEvent('page'),
  252 |             page.getByRole('link', {name: social.name}).click(),
  253 |         ]);
  254 |         await expect(newPage).toHaveURL(social.url);
  255 |         console.log("Url of New page - ", social.name, " is : ", newPage.url());
  256 |         await newPage.close();
  257 |     }
  258 | });
  259 | 
  260 | Then('each product should display the expected details name, description, price, image and {string} button', async ({page}, arg: string) => {
  261 |     // Step: And each product should display the expected details name, description, price, image and "Add to cart" button
  262 |     // From: tests\BDD\features\inventory.feature:80:5
  263 |     const currentProducts = page.locator('[data-test="inventory-item"]');
  264 | 
  265 |     for (let i = 0; i < expectedDetailsProducts.length; i++) {
  266 |         const prod = currentProducts.nth(i);
  267 | 
  268 |         const nameOfCurrentProd = prod.locator('[data-test="inventory-item-name"]');
> 269 |         await nameOfCurrentProd.click();
      |                                 ^ Error: locator.click: Target page, context or browser has been closed
  270 | 
  271 |         const detailsUrlProd = page.url();
  272 |         const detailsProd = page.locator('.inventory_details');
  273 |         const detailsNameProd = await detailsProd.locator('.inventory_details_name').innerText();
  274 |         const detailsDescProd = await detailsProd.locator('.inventory_details_desc').innerText();
  275 |         const detailsPriceProd = await detailsProd.locator('.inventory_details_price').innerText();
  276 |         const detailsImgProd = await detailsProd.locator('.inventory_details_img_container').locator('img').getAttribute('src');
  277 | 
  278 |         const detailsJsonProd = {
  279 |             "details prod name": detailsNameProd,
  280 |             "details prod desc": detailsDescProd,
  281 |             "details prod price": detailsPriceProd,
  282 |             "details prod url": detailsUrlProd
  283 |         };
  284 | 
  285 |         console.log(detailsJsonProd);
  286 | 
  287 |         expect(detailsUrlProd).toEqual(expectedDetailsProducts[i].url);
  288 |         expect(detailsNameProd).toEqual(expectedDetailsProducts[i].name);
  289 |         expect(detailsDescProd).toEqual(expectedDetailsProducts[i].description);
  290 |         expect(detailsPriceProd).toEqual(expectedDetailsProducts[i].price);
  291 |         expect(detailsImgProd).toEqual(expectedDetailsProducts[i].image);
  292 | 
  293 |         const detailsBtnProd = detailsProd.locator('.btn.btn_primary.btn_small.btn_inventory');
  294 |         await expect(detailsBtnProd).toBeVisible();
  295 |         expect(await detailsBtnProd.innerText()).toEqual(arg);
  296 |     }
  297 | 
  298 | });
```