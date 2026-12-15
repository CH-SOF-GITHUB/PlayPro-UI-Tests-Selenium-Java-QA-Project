# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: ..\.features-gen\tests\BDD\features\checkout.feature.spec.js >> Swag Labs Checkout >> Continue to Step 2 (Checkout: Overview)
- Location: .features-gen\tests\BDD\features\checkout.feature.spec.js:32:3

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.innerText: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('.header_secondary_container').locator('title')

```

# Test source

```ts
  1  | import {expect} from "@playwright/test";
  2  | import {createBdd} from "playwright-bdd";
  3  | 
  4  | const {Then} = createBdd();
  5  | 
  6  | /*Then('I should be redirected to Checkout Page (step 1)', async ({page}) => {
  7  |     // Step: Then I should be redirected to check out Page
  8  |     // From: tests\BDD\features\checkout.feature:18:5
  9  |     await expect(page).toHaveURL('https://www.saucedemo.com/checkout-step-one.html');
  10 | 
  11 |     const header = page.locator('.header_container');
  12 |     const checkoutTitle = header.locator('.title');
  13 |     expect(await checkoutTitle.innerText()).toEqual('Checkout: Your Information');
  14 | 
  15 |     const checkoutElement = page.locator('.checkout_info_container');
  16 |     const checkoutForm = checkoutElement.locator('.checkout_info');
  17 |     await expect(checkoutForm).toBeVisible();
  18 |     await expect(checkoutForm).toHaveCount(1);
  19 | });*/
  20 | 
  21 | Then('I should be redirected to Checkout Page \\(step {int})', async ({page}, step: number) => {
  22 |     // Step: Then I should be redirected to Check out Page (step 1)
  23 |     // From: tests\BDD\features\checkout.feature:31:5
  24 |     await expect(page).toHaveURL('https://www.saucedemo.com/checkout-step-one.html');
  25 | 
  26 |     const header = page.locator('.header_container');
  27 |     const checkoutTitle = header.locator('.title');
  28 |     expect(await checkoutTitle.innerText()).toEqual('Checkout: Your Information');
  29 | 
  30 |     const checkoutElement = page.locator('.checkout_info_container');
  31 |     const checkoutForm = checkoutElement.locator('.checkout_info');
  32 |     await expect(checkoutForm).toBeVisible();
  33 |     await expect(checkoutForm).toHaveCount(1);
  34 | 
  35 |     console.log("Checkout step ", step, "is loaded successfully")
  36 | });
  37 | 
  38 | Then('I enter First Name {string}', async ({page}, firstname: string) => {
  39 |     // Step: And I enter First Name "John"
  40 |     // From: tests\BDD\features\checkout.feature:45:5
  41 |     const FirstName = page.locator('[data-test="firstName"]');
  42 |     await FirstName.fill(firstname);
  43 |     console.log("CheckOut Information - FirstName : ", firstname, " is entered");
  44 | });
  45 | 
  46 | Then('I enter Last Name {string}', async ({page}, lastname: string) => {
  47 |     // Step: And I enter Last Name "Doe"
  48 |     // From: tests\BDD\features\checkout.feature:46:5
  49 |     const LastName = page.locator('[data-test="lastName"]');
  50 |     await LastName.fill(lastname);
  51 |     console.log("CheckOut Information - LastName : ", lastname, " is entered");
  52 | });
  53 | 
  54 | Then('I enter Zip\\/Postal Code {string}', async ({page}, zipcode: string) => {
  55 |     // Step: And I enter Zip/Postal Code "10001"
  56 |     // From: tests\BDD\features\checkout.feature:47:5
  57 |     const ZipCode = page.locator('[data-test="postalCode"]');
  58 |     await ZipCode.fill(zipcode);
  59 |     console.log("CheckOut Information - Zip/Postal Code : ", zipcode, " is entered");
  60 | });
  61 | 
  62 | Then('I should be redirected to Checkout Overview Page \\(step {int})', async ({page}, step: number) => {
  63 |     // Step: Then I should be redirected to Check out Overview Page (step 2)
  64 |     // From: tests\BDD\features\checkout.feature:49:5
  65 |     await expect(page).toHaveURL('https://www.saucedemo.com/checkout-step-two.html');
  66 | 
  67 |     const header = page.locator('.header_secondary_container');
> 68 |     const checkoutOverviewTitle = await header.locator('title').innerText();
     |                                                                 ^ Error: locator.innerText: Test timeout of 30000ms exceeded.
  69 |     expect(checkoutOverviewTitle).toEqual('Checkout: Overview');
  70 | 
  71 |     console.log("Checkout step ", step, "is loaded successfully")
  72 | });
```