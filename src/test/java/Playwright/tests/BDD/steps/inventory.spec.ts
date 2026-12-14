import {expect} from "@playwright/test";
import {createBdd} from "playwright-bdd";
import expectedProducts from '../../SwagLabs/Product-Data/products.json';
import expectedDetailsProducts from '../../SwagLabs/Product-Data/details-products.json';

const {Then} = createBdd();

const ascending_products_order = [
    "Sauce Labs Backpack",
    "Sauce Labs Bike Light",
    "Sauce Labs Bolt T-Shirt",
    "Sauce Labs Fleece Jacket",
    "Sauce Labs Onesie",
    "Test.allTheThings() T-Shirt (Red)"
]

const descending_products_order = [
    "Test.allTheThings() T-Shirt (Red)",
    "Sauce Labs Onesie",
    "Sauce Labs Fleece Jacket",
    "Sauce Labs Bolt T-Shirt",
    "Sauce Labs Bike Light",
    "Sauce Labs Backpack"
]

const ascending_prices_order = [
    "$7.99",
    "$9.99",
    "$15.99",
    "$15.99",
    "$29.99",
    "$49.99"
]

const descending_prices_order = [
    "$49.99",
    "$29.99",
    "$15.99",
    "$15.99",
    "$9.99",
    "$7.99"
]

Then('the inventory page header should display the logo, menu button and cart link', async ({page}) => {
    // Step: And the inventory page header should display the logo, menu button and cart link
    const catalogLogo = page.locator('.app_logo');
    await expect(catalogLogo).toBeVisible();
    await expect(catalogLogo).toHaveCount(1);
    await expect(catalogLogo).toHaveText('Swag Labs');

    const menuButton = page.locator('#react-burger-menu-btn');
    await expect(menuButton).toBeVisible();
    await expect(menuButton).toHaveCount(1);

    const cartLink = page.locator('[data-test="shopping-cart-link"]');
    await expect(cartLink).toBeVisible();
    await expect(cartLink).toHaveCount(1);
});

Then('the product catalog should display {int} products', async ({page}, count: number) => {
    // Step: And the product catalog should display 6 products
    await expect(page.locator('[data-test="inventory-item"]')).toHaveCount(count);
});

Then('each product should show a name, description, price, image and an {string} button', async ({page}, arg: string) => {
    // Step: And each product should show a name, description, price, image and an "Add to cart" button
    const listOfProds = page.locator('[data-test="inventory-item"]');
    const count = await listOfProds.count();
    expect(count).toBeGreaterThan(0);

    for (let i = 0; i < count; i++) {
        const prod = listOfProds.nth(i);
        const name = prod.locator('[data-test="inventory-item-name"]');
        await expect(name).toBeVisible();
        await expect(name).not.toBeEmpty();

        const desc = prod.locator('[data-test="inventory-item-desc"]');
        await expect(desc).toBeVisible();
        await expect(desc).not.toBeEmpty();

        const price = prod.locator('[data-test="inventory-item-price"]');
        await expect(price).toBeVisible();
        await expect(price).toHaveText(/^\$\d+\.\d{2}$/);

        const image = prod.locator('img.inventory_item_img');
        await expect(image).toBeVisible();
        await expect(image).toHaveAttribute('src', /.+/);

        const button = prod.getByRole('button', {name: arg});
        await expect(button).toBeVisible();
        await expect(button).toHaveCount(1);
    }
});

Then('the cart badge should not be visible', async ({page}) => {
    // Step: And the cart badge should not be visible
    await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveCount(0);
});

Then('each product should display the expected name, description, price, image and an {string} button', async ({page}, arg: string) => {
    // Step: And each product should display the expected name, description, price, image and an "Add to cart" button
    const products = page.locator('[data-test="inventory-item"]');
    await expect(products).toHaveCount(expectedProducts.length);

    for (let i = 0; i < expectedProducts.length; i++) {
        const prod = products.nth(i);
        await expect(prod).toHaveCount(1);

        const name = prod.locator('[data-test="inventory-item-name"]');
        const desc = prod.locator('[data-test="inventory-item-desc"]');
        const price = prod.locator('[data-test="inventory-item-price"]');

        console.log("Product : ", (i + 1), " has name : ", await name.innerHTML(), " and price : ", await price.innerText());

        await expect(name).toHaveText(expectedProducts[i].name);
        await expect(desc).toHaveText(expectedProducts[i].description);
        await expect(price).toHaveText(expectedProducts[i].price);

        const button = prod.getByRole('button', {name: 'Add to cart'});
        await expect(button).toBeVisible();
        await expect(button).toHaveText(arg);
    }
});

Then('the sort option {string} should be selected by default', async ({page}, option: string) => {
    // Step: And the sort option "Name (A to Z)" should be selected by default
    const sortedOption1 = page.locator('[data-test="product-sort-container"]');
    await expect(sortedOption1.locator("option:checked")).toHaveText(option);
    const sortedActive = page.locator('[data-test="active-option"]');
    await expect(sortedActive).toHaveText(option);
});


Then('the product names should be sorted in ascending order', async ({page}) => {
    // Step: And the product names should be sorted in ascending order
    const currentProds = page.locator('[data-test="inventory-item"]');

    for (let i = 0; i < ascending_products_order.length; i++) {
        const prod = currentProds.nth(i);

        const currentName = await prod.locator('[data-test="inventory-item-name"]').innerText();

        console.log("Product - ", (i + 1), " is : ", currentName);

        expect(currentName).toEqual(ascending_products_order[i]);

        console.log("Ascending product - ", (i + 1), " is : ", ascending_products_order[i]);
    }
});

Then('the sort option {string} should be selected', async ({page}, option: string) => {
    // Step: And the sort option "Name (Z to A)" should be selected
    // From: tests\BDD\features\inventory.feature:35:5
    const sortedOption2 = page.locator('[data-test="product-sort-container"]');

    await sortedOption2.selectOption(option);

    await expect(sortedOption2.locator("option:checked")).toHaveText(option);
    const sortedActive = page.locator('[data-test="active-option"]');
    await expect(sortedActive).toHaveText(option);
});

Then('the product names should be sorted in descending order', async ({page}) => {
    // Step: And the product names should be sorted in descending order
    // From: tests\BDD\features\inventory.feature:36:5
    const currentProds = page.locator('[data-test="inventory-item"]');

    for (let i = 0; i < descending_products_order.length; i++) {
        const prod = currentProds.nth(i);

        const currentName = await prod.locator('[data-test="inventory-item-name"]').innerText();

        console.log("Product - ", (i + 1), " is : ", currentName);

        expect(currentName).toEqual(descending_products_order[i]);

        console.log("Descending product - ", (i + 1), " is : ", descending_products_order[i]);
    }
});

Then('the product prices should be sorted in ascending order', async ({page}) => {
    // Step: And the product prices should be sorted in ascending order
    // From: tests\BDD\features\inventory.feature:43:5
    const currentProds = page.locator('[data-test="inventory-item"]');

    for (let i = 0; i < ascending_prices_order.length; i++) {
        const prod = currentProds.nth(i);

        const currentPrice = await prod.locator('[data-test="inventory-item-price"]').innerText();

        console.log("Price of product - ", (i + 1), " is : ", currentPrice);

        expect(currentPrice).toEqual(ascending_prices_order[i]);

        console.log("Ascending price of product - ", (i + 1), " is : ", ascending_prices_order[i]);
    }
});

Then('the product prices should be sorted in descending order', async ({page}) => {
    // Step: And the product prices should be sorted in descending order
    // From: tests\BDD\features\inventory.feature:52:5
    const currentProds = page.locator('[data-test="inventory-item"]');

    for (let i = 0; i < descending_prices_order.length; i++) {
        const prod = currentProds.nth(i);

        const currentPrice = await prod.locator('[data-test="inventory-item-price"]').innerText();

        console.log("Price of product - ", (i + 1), " is : ", currentPrice);

        expect(currentPrice).toEqual(descending_prices_order[i]);

        console.log("Descending price of product - ", (i + 1), " is : ", descending_prices_order[i]);
    }
});

Then('The footer copy should display the exact text {string}', async ({page}, copy: string) => {
    // Step: And The footer copy should display the exact text "© 2026 Sauce Labs. All Rights Reserved. Terms of Service | Privacy Policy"
    // From: tests\BDD\features\inventory.feature:59:5
    const footer = page.locator('.footer');

    const actual_copy_footer = await footer.locator('.footer_copy').innerText();

    expect(actual_copy_footer).toEqual(copy);
});

Then('each social link should have to the exact text', async ({page}) => {
    // Step: And each social link should redirect to the exact page by url
    // From: tests\BDD\features\inventory.feature:66:5
    const social_x = page.getByRole('link', {name: 'X'});

    const social_facebook = page.getByRole('link', {name: 'Facebook'});

    const social_linkedin = page.getByRole('link', {name: 'LinkedIn'});

    console.log("social x link : ", await social_x.innerText());
    console.log("social facebook link : ", await social_facebook.innerText());
    console.log("social linkedin link : ", await social_linkedin.innerText());
});

Then('each social link should redirect to the exact page', async ({page, context}) => {
    // Step: And each social link should redirect to the exact page
    const expectedLinks = [
        {name: 'X', url: /x\.com\/saucelabs/},
        {name: 'Facebook', url: /facebook\.com\/saucelabs/},
        {name: 'LinkedIn', url: /linkedin\.com\/company\/sauce-labs/},
    ];

    for (const social of expectedLinks) {
        const [newPage] = await Promise.all([
            context.waitForEvent('page'),
            page.getByRole('link', {name: social.name}).click(),
        ]);
        await expect(newPage).toHaveURL(social.url);
        console.log("Url of New page - ", social.name, " is : ", newPage.url());
        await newPage.close();
    }
});

Then('each product should display the expected details name, description, price, image and {string} button', async ({page}, arg: string) => {
    // Step: And each product should display the expected details name, description, price, image and "Add to cart" button
    // From: tests\BDD\features\inventory.feature:80:5
    const currentProducts = page.locator('[data-test="inventory-item"]');

    for (let i = 0; i < expectedDetailsProducts.length; i++) {
        const prod = currentProducts.nth(i);

        const nameOfCurrentProd = prod.locator('[data-test="inventory-item-name"]');
        await nameOfCurrentProd.click();

        const detailsUrlProd = page.url();
        const detailsProd = page.locator('.inventory_details');
        const detailsNameProd = await detailsProd.locator('.inventory_details_name').innerText();
        const detailsDescProd = await detailsProd.locator('.inventory_details_desc').innerText();
        const detailsPriceProd = await detailsProd.locator('.inventory_details_price').innerText();
        const detailsImgProd = await detailsProd.locator('.inventory_details_img_container').locator('img').getAttribute('src');

        const detailsJsonProd = {
            "details prod name": detailsNameProd,
            "details prod desc": detailsDescProd,
            "details prod price": detailsPriceProd,
            "details prod url": detailsUrlProd
        };

        console.log(detailsJsonProd);

        expect(detailsUrlProd).toEqual(expectedDetailsProducts[i].url);
        expect(detailsNameProd).toEqual(expectedDetailsProducts[i].name);
        expect(detailsDescProd).toEqual(expectedDetailsProducts[i].description);
        expect(detailsPriceProd).toEqual(expectedDetailsProducts[i].price);
        expect(detailsImgProd).toEqual(expectedDetailsProducts[i].image);

        const detailsBtnProd = detailsProd.locator('.btn.btn_primary.btn_small.btn_inventory');
        await expect(detailsBtnProd).toBeVisible();
        expect(await detailsBtnProd.innerText()).toEqual(arg);

        const backToProductsBtn = page.getByRole('button', {name: 'Back to products'});
        await backToProductsBtn.click();
        await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
    }

});