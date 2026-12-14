import {expect} from "@playwright/test";
import {createBdd} from "playwright-bdd";

const {When, Then} = createBdd();

const products_to_added = [
    "Sauce Labs Bolt T-Shirt",
    "Sauce Labs Onesie",
    "Sauce Labs Bike Light",
    "Test.allTheThings() T-Shirt (Red)"
]

When('I add any product from the inventory page', async ({page}) => {
    // Step: And I add any product from the inventory page
    // From: tests\BDD\features\cart.feature:11:5
    const singleProd = page.locator('[data-test="inventory-item"]', {hasText: 'Sauce Labs Onesie'});
    const addToCartBtn = singleProd.getByRole('button', {name: 'Add to cart'});
    await addToCartBtn.click();
});

Then('The cart badge account should be incremented', async ({page}) => {
    // Step: Then The cart badge account should be incremented
    // From: tests\BDD\features\cart.feature:12:5
    const cartBadge = page.locator('.shopping_cart_badge');
    await expect(cartBadge).toBeVisible();
    await expect(cartBadge).toHaveCount(1);
    await expect(cartBadge).toHaveText("1");

    const cartLink = page.locator('.shopping_cart_link');
    await expect(cartLink).toBeVisible();
    await expect(cartLink).toHaveCount(1);
    await expect(cartLink).toHaveAttribute('aria-label', 'Cart, 1 items');
});

When('I click on the cart link', async ({page}) => {
    // Step: And I click on the cart link
    // From: tests\BDD\features\cart.feature:13:5
    const cartLink = page.locator('.shopping_cart_link');
    await expect(cartLink).toBeVisible();
    await expect(cartLink).toHaveCount(1);
    await cartLink.click();
});

Then('I should be redirected to the cart page', async ({page}) => {
    // Step: Then I should be redirected to the cart page
    // From: tests\BDD\features\cart.feature:14:5
    await expect(page).toHaveURL('https://www.saucedemo.com/cart.html');
});

Then('The cart should be contain the product already added', async ({page}) => {
    // Step: And The cart should be contained the product already added
    // From: tests\BDD\features\cart.feature:15:5
    const cartTitle = page.locator('.title');
    await expect(cartTitle).toHaveText('Your Cart');

    const cartItems = page.locator('[data-test="inventory-item"]');
    await expect(cartItems).toHaveCount(1);

    const cartProdQte = cartItems.locator('[data-test="item-quantity"]');
    expect(parseInt(await cartProdQte.innerText())).toBe(1);

    const cartProdName = cartItems.locator('[data-test="inventory-item-name"]');
    await expect(cartProdName).toHaveText('Sauce Labs Onesie');

    const cartProdDesc = cartItems.locator('[data-test="inventory-item-desc"]');
    await expect(cartProdDesc).toHaveText("Rib snap infant onesie for the junior automation engineer in development. Reinforced 3-snap bottom closure, two-needle hemmed sleeved and bottom won't unravel.");

    const cartProdPrice = cartItems.locator('[data-test="inventory-item-price"]');
    await expect(cartProdPrice).toHaveText('$7.99');

    const continueBtn = page.getByRole('button', {name: 'Continue Shopping'});
    await expect(continueBtn).toBeVisible();
    await expect(continueBtn).toHaveCount(1);

    const checkoutBtn = page.getByRole('button', {name: 'Checkout'});
    await expect(checkoutBtn).toBeVisible();
    await expect(checkoutBtn).toHaveCount(1);
});

Then('I add multiple products from the inventory page', async ({page}) => {
    // Step: And I add multiple products from the inventory page
    // From: tests\BDD\features\cart.feature:23:5
    for (let i = 0; i < products_to_added.length; i++) {
        const prod = page.locator('[data-test="inventory-item"]', {hasText: products_to_added[i]}).getByRole('button', {name: 'Add to cart'});
        await prod.click();

        console.log("Product ", `\`${products_to_added[i]}\` is added to cart`);
    }

});

Then('The cart badge account should be equal to number of products added', async ({page}) => {
    // Step: Then The cart badge account should be equal to number of products added
    // From: tests\BDD\features\cart.feature:24:5
    const cartBadge = page.locator('.shopping_cart_badge');
    await expect(cartBadge).toBeVisible();
    await expect(cartBadge).toHaveCount(1);
    await expect(cartBadge).toHaveText("4");

    const cartLink = page.locator('.shopping_cart_link');
    await expect(cartLink).toBeVisible();
    await expect(cartLink).toHaveCount(1);
    await expect(cartLink).toHaveAttribute('aria-label', 'Cart, 4 items');
});

Then('The cart should be contain the products already added', async ({page}) => {
    // Step: And The cart should be contained the products already added
    // From: tests\BDD\features\cart.feature:27:5
    const cartTitle = page.locator('.title');
    await expect(cartTitle).toHaveText('Your Cart');

    const cartItems = page.locator('[data-test="inventory-item"]');
    await expect(cartItems).toHaveCount(4);

    //
    const firstCartProdQte = cartItems.locator('[data-test="item-quantity"]').first();
    expect(parseInt(await firstCartProdQte.innerText())).toBe(1);

    const firstCartProdName = cartItems.locator('[data-test="inventory-item-name"]').first();
    await expect(firstCartProdName).toHaveText('Sauce Labs Bolt T-Shirt');

    const firstCartProdDesc = cartItems.locator('[data-test="inventory-item-desc"]').first();
    await expect(firstCartProdDesc).toHaveText("Get your testing superhero on with the Sauce Labs bolt T-shirt. From American Apparel, 100% ringspun combed cotton, heather gray with red bolt.");

    const firstCartProdPrice = cartItems.locator('[data-test="inventory-item-price"]').first();
    await expect(firstCartProdPrice).toHaveText('$15.99');
    //
    const lastCartProdQte = cartItems.locator('[data-test="item-quantity"]').last();
    expect(parseInt(await lastCartProdQte.innerText())).toBe(1);

    const lastCartProdName = cartItems.locator('[data-test="inventory-item-name"]').last();
    await expect(lastCartProdName).toHaveText('Test.allTheThings() T-Shirt (Red)');

    const lastCartProdDesc = cartItems.locator('[data-test="inventory-item-desc"]').last();
    await expect(lastCartProdDesc).toHaveText("This classic Sauce Labs t-shirt is perfect to wear when cozying up to your keyboard to automate a few tests. Super-soft and comfy ringspun combed cotton.");

    const lastCartProdPrice = cartItems.locator('[data-test="inventory-item-price"]').last();
    await expect(lastCartProdPrice).toHaveText('$15.99');

    //
    const CartRemoveBtn = cartItems.locator('.btn.btn_secondary.btn_small.cart_button');
    await expect(CartRemoveBtn).toHaveCount(4);
    await expect(CartRemoveBtn).toHaveText(['Remove', 'Remove', 'Remove', 'Remove']);
    (await CartRemoveBtn.all()).forEach(prod => expect(prod).toBeVisible());
    //
    const continueBtn = page.getByRole('button', {name: 'Continue Shopping'});
    await expect(continueBtn).toBeVisible();
    await expect(continueBtn).toHaveCount(1);
    //
    const checkoutBtn = page.getByRole('button', {name: 'Checkout'});
    await expect(checkoutBtn).toBeVisible();
    await expect(checkoutBtn).toHaveCount(1);
});

Then('I click on Remove button', async ({page}) => {
    // Step: And I click on Remove button
    // From: tests\BDD\features\cart.feature:39:5
    const cartItems = page.locator('[data-test="inventory-item"]');
    const remove = cartItems.locator('.btn.btn_secondary.btn_small.cart_button');
    await remove.click();
});

Then('The product should be deleted and The cart should be empty', async ({page}) => {
    // Step: Then The product should be deleted and The cart should be empty
    // From: tests\BDD\features\cart.feature:40:5
    const cartBadge = page.locator('.shopping_cart_badge');
    await expect(cartBadge).not.toBeVisible();
    await expect(cartBadge).toHaveCount(0);

    const cartLink = page.locator('.shopping_cart_link');
    await expect(cartLink).toBeVisible();
    await expect(cartLink).toHaveCount(1);
    await expect(cartLink).toHaveAttribute('aria-label', 'Cart, empty');

    const cart_has_removed = page.locator('.removed_cart_item');
    await expect(cart_has_removed).toHaveCount(1);
    await expect(cart_has_removed).toBeEmpty();
});

Then('I click on Remove button for in front of each product', async ({page}) => {
    // Step: And I click on Remove button for in front of each product
    // From: tests\BDD\features\cart.feature:51:5
    const cartItems = page.locator('[data-test="inventory-item"]');

    for (let i = 0; i < products_to_added.length; i++) {
        // ✅ Toujours prendre le 1er élément restant (index 0)
        const cartItem = cartItems.first();
        const productName = await cartItem.locator('[data-test="inventory-item-name"]').innerText();

        await cartItem.locator('.btn.btn_secondary.btn_small.cart_button').click();
        console.log('product - ', productName, ' was deleted');
    }
});

Then('All products should be deleted and The cart should be empty', async ({page}) => {
    // Step: Then All products should be deleted and The cart should be empty
    // From: tests\BDD\features\cart.feature:52:5
    const cartBadge = page.locator('.shopping_cart_badge');
    await expect(cartBadge).not.toBeVisible();
    await expect(cartBadge).toHaveCount(0);

    const cartLink = page.locator('.shopping_cart_link');
    await expect(cartLink).toBeVisible();
    await expect(cartLink).toHaveCount(1);
    await expect(cartLink).toHaveAttribute('aria-label', 'Cart, empty');

    const cart_has_removed = page.locator('.removed_cart_item');
    await expect(cart_has_removed).toHaveCount(4);

    (await cart_has_removed.all()).forEach(item => expect(item).toBeEmpty());
});

Then('I click on {string} button', async ({page}, arg: string) => {
    // Step: And I click on "Continue Shopping" button
    // From: tests\BDD\features\cart.feature:64:5
    const continueBtn = page.getByRole('button', {name: arg});
    await continueBtn.click();
    console.log(arg, " button was clicked")
});

Then('I should be return to the inventory page', async ({page}) => {
    // Step: Then I should be return to the inventory page
    // From: tests\BDD\features\cart.feature:65:5
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
    const allCatalogProducts = page.locator('[data-test="inventory-item"]');
    await expect(allCatalogProducts).toHaveCount(6);
});

Then('the cart state should be conserved', async ({page}) => {
    // Step: And the cart state should be conserved
    // From: tests\BDD\features\cart.feature:66:5
    await page.locator('.shopping_cart_link').click();

    const cartItems = page.locator('[data-test="inventory-item"]');
    await expect(cartItems).toHaveCount(4);

    const cartLink = page.locator('.shopping_cart_link');
    await expect(cartLink).toBeVisible();
    await expect(cartLink).toHaveCount(1);
    await expect(cartLink).toHaveAttribute('aria-label', 'Cart, 4 items');

    const cart_has_removed = page.locator('.removed_cart_item');
    await expect(cart_has_removed).toHaveCount(0);
});

Then('The cart should be empty', async ({page}) => {
    // Step: And The cart should be empty
    // From: tests\BDD\features\cart.feature:75:5
    const cartBadge = page.locator('.shopping_cart_badge');
    await expect(cartBadge).not.toBeVisible();
    await expect(cartBadge).toHaveCount(0);

    const cartLink = page.locator('.shopping_cart_link');
    await expect(cartLink).toBeVisible();
    await expect(cartLink).toHaveCount(1);
    await expect(cartLink).toHaveAttribute('aria-label', 'Cart, empty');

    const cart_has_removed = page.locator('.removed_cart_item');
    await expect(cart_has_removed).toHaveCount(0);
    await expect(cart_has_removed).not.toBeVisible();

    console.log("The cart is correctly empty by default");
});
