import {expect} from "@playwright/test";
import {createBdd} from "playwright-bdd";
import expectedProducts from '../../SwagLabs/Product-Data/products.json';

const {Then} = createBdd();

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

Then('the sort option {string} should be selected by default', async ({page}, option: string) => {
    // Step: And the sort option "Name (A to Z)" should be selected by default
    const sortSelect = page.locator('[data-test="product-sort-container"]');
    await expect(sortSelect).toBeVisible();
    await expect(sortSelect.locator('option:checked')).toHaveText(option);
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