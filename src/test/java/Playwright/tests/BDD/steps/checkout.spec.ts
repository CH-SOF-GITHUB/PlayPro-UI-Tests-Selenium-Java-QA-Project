import {expect} from "@playwright/test";
import {createBdd} from "playwright-bdd";

const {Then} = createBdd();

/*Then('I should be redirected to Check out Page (step 1)', async ({page}) => {
    // Step: Then I should be redirected to check out Page
    // From: tests\BDD\features\checkout.feature:18:5
    await expect(page).toHaveURL('https://www.saucedemo.com/checkout-step-one.html');

    const header = page.locator('.header_container');
    const checkoutTitle = header.locator('.title');
    expect(await checkoutTitle.innerText()).toEqual('Checkout: Your Information');

    const checkoutElement = page.locator('.checkout_info_container');
    const checkoutForm = checkoutElement.locator('.checkout_info');
    await expect(checkoutForm).toBeVisible();
    await expect(checkoutForm).toHaveCount(1);
});*/

Then('I should be redirected to Checkout Page \\(step {int})', async ({page}, step: number) => {
    // Step: Then I should be redirected to Check out Page (step 1)
    // From: tests\BDD\features\checkout.feature:31:5
    await expect(page).toHaveURL('https://www.saucedemo.com/checkout-step-one.html');

    const header = page.locator('.header_container');
    const checkoutTitle = header.locator('.title');
    expect(await checkoutTitle.innerText()).toEqual('Checkout: Your Information');

    const checkoutElement = page.locator('.checkout_info_container');
    const checkoutForm = checkoutElement.locator('.checkout_info');
    await expect(checkoutForm).toBeVisible();
    await expect(checkoutForm).toHaveCount(1);

    console.log("Checkout step ", step, "is loaded successfully")
});

Then('I enter First Name {string}', async ({page}, firstname: string) => {
    // Step: And I enter First Name "John"
    // From: tests\BDD\features\checkout.feature:45:5
    const FirstName = page.locator('[data-test="firstName"]');
    await FirstName.fill(firstname);
    console.log("CheckOut Information - FirstName : ", firstname, " is entered");
});

Then('I enter Last Name {string}', async ({page}, lastname: string) => {
    // Step: And I enter Last Name "Doe"
    // From: tests\BDD\features\checkout.feature:46:5
    const LastName = page.locator('[data-test="lastName"]');
    await LastName.fill(lastname);
    console.log("CheckOut Information - LastName : ", lastname, " is entered");
});

Then('I enter Zip\\/Postal Code {string}', async ({page}, zipcode: string) => {
    // Step: And I enter Zip/Postal Code "10001"
    // From: tests\BDD\features\checkout.feature:47:5
    const ZipCode = page.locator('[data-test="postalCode"]');
    await ZipCode.fill(zipcode);
    console.log("CheckOut Information - Zip/Postal Code : ", zipcode, " is entered");
});

Then('I should be redirected to Checkout Overview Page \\(step {int})', async ({page}, step: number) => {
    // Step: Then I should be redirected to Check out Overview Page (step 2)
    // From: tests\BDD\features\checkout.feature:49:5
    await expect(page).toHaveURL('https://www.saucedemo.com/checkout-step-two.html');

    const header = page.locator('[data-test="secondary-header"]');
    const checkoutOverviewTitle = await header.innerText();
    expect(checkoutOverviewTitle).toEqual('Checkout: Overview');

    console.log("Checkout step ", step, "is loaded successfully")
});

Then('I should be redirected to Checkout Complete Page \\(step {int})', async ({page}, step: number) => {
    // Step: Then I should be redirected to Check out Complete Page (step 3)
    // From: tests\BDD\features\checkout.feature:69:5
    await expect(page).toHaveURL('https://www.saucedemo.com/checkout-complete.html');

    const header = page.locator('[data-test="secondary-header"]');
    const checkoutOverviewTitle = await header.innerText();
    expect(checkoutOverviewTitle).toEqual('Checkout: Complete!');

    console.log("Checkout step ", step, "is loaded successfully")
});

Then('The order confirmation {string} should be displayed', async ({page}, message: string) => {
    // Step: And The order confirmation "Thank you for your order!" should be displayed
    const completeHeader = await page.locator('[data-test="complete-header"]').innerText();
    expect(completeHeader).toEqual(message);

    const completeText = await page.locator('[data-test="complete-text"]').innerText();
    expect(completeText).toEqual('Your order has been dispatched, and will arrive just as fast as the pony can get there!');
});

Then('The information error message {string} is displayed', async ({page}, msg: string) => {
    // Step: Then The information error message "Error: First Name is required" is displayed
    // From: tests\BDD\features\checkout.feature:88:5
    const ErrorMsg = page.locator('.error-message-container');
    const message = await ErrorMsg.locator('h3').innerText();

    expect(message).toEqual(msg);

    console.log("Checkout: Your Information - Error message `", message, "` is displayed");
});

Then('I should be return to Cart with all products already saved', async ({page}) => {
    // Step: Then I should be return to Cart with all products already saved
    // From: tests\BDD\features\checkout.feature:143:5
    await expect(page).toHaveURL('https://www.saucedemo.com/cart.html');
    await expect(page.locator('[data-test="inventory-item"]')).toHaveCount(4);
});

Then('I should be return to Catalogue with all products already saved', async ({page}) => {
    // Step: Then I should be return to Catalogue with all products already saved
    // From: tests\BDD\features\checkout.feature:162:5
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');

    const listOfProds = page.locator('[data-test="inventory-item"]');
    await expect(listOfProds).toHaveCount(6);

    for (let i = 0; i < (await listOfProds.all()).length; i++) {
        const prod = listOfProds.nth(i);
        await expect(prod).toBeVisible();
        await expect(prod).toHaveCount(1);
    }

    const removeBtn = page.locator('.btn.btn_secondary.btn_small.btn_inventory').filter({hasText: 'Remove'});
    await expect(removeBtn).toHaveCount(4);
});