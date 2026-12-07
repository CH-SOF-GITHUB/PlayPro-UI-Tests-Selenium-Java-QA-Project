// spec: specs/swag-labs-ui-testing.md
// seed: tests/seed.spec.ts
import {expect, test} from '@playwright/test';

const EXPECTED_PRODUCT = {
    name: 'Sauce Labs Fleece Jacket',
    description: 'It\'s not every day that you come across a midweight quarter-zip fleece jacket capable of handling everything from a relaxing day outdoors to a busy day at the office.',
    price: '$49.99'
}

test.describe('Fiche produit et synchronisation avec le catalogue', () => {
    test('TC01: Ouvrir la fiche produit depuis le catalogue', async ({page}) => {
        // 1. Naviguer vers https://www.saucedemo.com/ (URL du seed).
        await page.goto('/');

        // 2. Saisir `standard_user` et `secret_sauce`, puis cliquer sur `Login`.
        await page.getByRole('textbox', {name: 'Username'}).fill('standard_user');
        await page.getByLabel('Password').fill('secret_sauce');
        await page.getByRole('button', {name: 'Login'}).click();

        // 3. Vérifier l'arrivée sur le catalogue : URL d'inventaire et 6 produits affichés.
        await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
        await expect(page.locator('[data-test="inventory-item"]')).toHaveCount(6);

        // 4. Cliquer sur le nom du produit « Sauce Labs Backpack » dans la grille.
        await page.locator('[data-test="item-4-title-link"]').click();

        // 5. Vérifier l'ouverture de la fiche produit : URL, nom, description, prix, image et retour au catalogue.
        await expect(page).toHaveURL(/\/inventory-item\.html\?id=/);
        await expect(page.locator('[data-test="inventory-item-name"]')).toHaveText('Sauce Labs Backpack');
        await expect(page.locator('[data-test="inventory-item-desc"]')).toBeVisible();
        await expect(page.locator('[data-test="inventory-item-price"]')).toHaveText('$29.99');
        await expect(page.locator('[data-test="item-sauce-labs-backpack-img"]')).toBeVisible();
        await expect(page.locator('[data-test="back-to-products"]')).toBeVisible();
    });

    test('TC02: Ouvrir la fiche produit depuis la catalogue En comparant les informations entre les détails et la catalogue', async ({page}) => {
        // 1. Naviguer vers https://www.saucedemo.com/ (URL du seed).
        await page.goto('/');

        // 2. Saisir `standard_user` et `secret_sauce`, puis cliquer sur `Login`.
        await page.getByRole('textbox', {name: 'Username'}).fill('standard_user');
        await page.getByLabel('Password').fill('secret_sauce');
        await page.getByRole('button', {name: 'Login'}).click();

        // 3. Vérifier la navigation vers la catalogue: URL d'inventaire et 6 produits affichés.
        await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
        await expect(page.locator('[data-test="inventory-item"]')).toHaveCount(6);

        // 4. Vérifier que le produit qu'on va inspecter ses détails existe dans la page catalogue.
        const card = page.locator('[data-test="inventory-item"]').filter({hasText: EXPECTED_PRODUCT.name});
        await expect(card).toHaveCount(1);

        const catgCardName = await card.locator('[data-test="inventory-item-name"]').innerText();
        const catgCardDesc = await card.locator('[data-test="inventory-item-desc"]').innerText();
        const catgCardPrice = await card.locator('[data-test="inventory-item-price"]').innerText();

        expect(catgCardName).toEqual(EXPECTED_PRODUCT.name);
        expect(catgCardDesc).toEqual(EXPECTED_PRODUCT.description);
        expect(catgCardPrice).toEqual(EXPECTED_PRODUCT.price);

        // 5. Cliquer sur le nom du produit
        await card.locator('[data-test="inventory-item-name"]').click();

        // 6. Vérifier la navigation à la page de détails du ce produit
        await expect(page).toHaveURL('https://www.saucedemo.com/inventory-item.html?id=5');

        // 7. Comparer les informations de détails du produit par rapport au produit dans la catalogue
        const details = page.locator('[data-test="inventory-container"]');
        const detailsCardName = await details.locator('[data-test="inventory-item-name"]').innerText();
        const detailsCardDesc = await details.locator('[data-test="inventory-item-desc"]').innerText();
        const detailsCardPrice = await details.locator('[data-test="inventory-item-price"]').innerText();

        expect(detailsCardName).toEqual(catgCardName);
        expect(detailsCardDesc).toEqual(catgCardDesc);
        expect(detailsCardPrice).toEqual(catgCardPrice);

        expect(detailsCardName).toEqual(EXPECTED_PRODUCT.name);
        expect(detailsCardDesc).toEqual(EXPECTED_PRODUCT.description);
        expect(detailsCardPrice).toEqual(EXPECTED_PRODUCT.price);

        // 8. Vérifier que le bouton 'Add to card' visible et existe
        const detailsAddToCardBtn = page.getByRole('button', {name: 'Add to cart'});
        await expect(detailsAddToCardBtn).toBeVisible();

        // 9. Vérifier que le bouton 'Back to products' visible et existe
        const backToProdsBtn = page.getByRole('button', {name: 'Back to products'});
        await expect(backToProdsBtn).toBeVisible();
    });
});
