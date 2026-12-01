// spec: specs/swag-labs-ui-testing.md
// seed: tests/seed.spec.ts
import {test, expect} from '@playwright/test';

const EXPECTED_NAMES = [
    'Sauce Labs Backpack',
    'Sauce Labs Bike Light',
    'Sauce Labs Bolt T-Shirt',
    'Sauce Labs Fleece Jacket',
    'Sauce Labs Onesie',
    'Test.allTheThings() T-Shirt (Red)',
];

const EXPECTED_PRICES = ['$29.99', '$9.99', '$15.99', '$49.99', '$7.99', '$15.99'];

test.describe('Affichage du catalogue et des informations produit', () => {
    test('TC01: En-tête du catalogue avec logo, menu et lien panier', async ({page}) => {
        // 1. Se connecter avec le compte nominal et afficher le catalogue.
        await page.goto('https://www.saucedemo.com/');
        await page.getByRole('textbox', {name: 'Username'}).fill('standard_user');
        await page.getByLabel('Password').fill('secret_sauce');
        await page.getByRole('button', {name: 'Login'}).click();
        await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');

        // 2. Vérifier le logo, le bouton de menu et le lien panier.
        await expect(page.locator('.app_logo')).toHaveText('Swag Labs');
        await expect(page.getByRole('button', {name: 'Open Menu'})).toBeVisible();
        await expect(page.locator('.shopping_cart_link')).toBeVisible();
    });

    test('TC02: Barre de tri avec quatre options et tri par défaut', async ({page}) => {
        // 1. Se connecter et afficher le catalogue.
        await page.goto('https://www.saucedemo.com/');
        await page.getByRole('textbox', {name: 'Username'}).fill('standard_user');
        await page.getByLabel('Password').fill('secret_sauce');
        await page.getByRole('button', {name: 'Login'}).click();
        await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');

        // 2. Relever les options du sélecteur de tri.
        const sort = page.locator('select.product_sort_container');
        await expect(sort).toBeVisible();
        const options = await sort.locator('option').evaluateAll((nodes) =>
            nodes.map((node) => ({value: node.value, label: node.textContent?.trim()}))
        );
        console.log(`Options de tri : ${JSON.stringify(options)}`);
        expect(options).toEqual([
            {value: 'az', label: 'Name (A to Z)'},
            {value: 'za', label: 'Name (Z to A)'},
            {value: 'lohi', label: 'Price (low to high)'},
            {value: 'hilo', label: 'Price (high to low)'},
        ]);

        // 3. Vérifier que le tri par défaut est `Name (A to Z)`.
        await expect(sort).toHaveValue('az');
    });

    test('TC03: Six produits affichés dans l`ordre alphabétique par défaut', async ({page}) => {
        // 1. Se connecter et afficher le catalogue.
        await page.goto('https://www.saucedemo.com/');
        await page.getByRole('textbox', {name: 'Username'}).fill('standard_user');
        await page.getByLabel('Password').fill('secret_sauce');
        await page.getByRole('button', {name: 'Login'}).click();
        await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');

        // 2. Relever les noms affichés dans l'ordre de la grille.
        await expect(page.locator('.inventory_item')).toHaveCount(6);
        const names = await page.locator('.inventory_item_name').allInnerTexts();
        console.log(`Noms affichés par défaut : ${JSON.stringify(names)}`);

        // 3. Comparer à la référence connue et à l'ordre A → Z.
        expect(names).toEqual(EXPECTED_NAMES);
        expect([...names].sort((a, b) => a.localeCompare(b))).toEqual(names);
    });

    test('TC04: Description renseignée pour chaque produit', async ({page}) => {
        // 1. Se connecter et afficher le catalogue.
        await page.goto('https://www.saucedemo.com/');
        await page.getByRole('textbox', {name: 'Username'}).fill('standard_user');
        await page.getByLabel('Password').fill('secret_sauce');
        await page.getByRole('button', {name: 'Login'}).click();
        await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');

        // 2. Relever les descriptions de la grille.
        await expect(page.locator('.inventory_item')).toHaveCount(6);
        const descriptions = await page.locator('.inventory_item_desc').allInnerTexts();
        console.log(`Descriptions affichées : ${JSON.stringify(descriptions)}`);

        // 3. Vérifier que chaque produit porte une description lisible.
        expect(descriptions).toHaveLength(6);
        for (const description of descriptions) {
            expect(description.trim().length).toBeGreaterThan(0);
        }
    });

    test('TC05: Prix exacts et formatés pour chaque produit', async ({page}) => {
        // 1. Se connecter et afficher le catalogue.
        await page.goto('https://www.saucedemo.com/');
        await page.getByRole('textbox', {name: 'Username'}).fill('standard_user');
        await page.getByLabel('Password').fill('secret_sauce');
        await page.getByRole('button', {name: 'Login'}).click();
        await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');

        // 2. Relever les prix affichés lors de la première exécution.
        await expect(page.locator('.inventory_item')).toHaveCount(6);
        const prices = await page.locator('.inventory_item_price').allInnerTexts();
        console.log(`Prix affichés : ${JSON.stringify(prices)}`);

        // 3. Vérifier la référence connue et le format `$X.XX`.
        expect(prices).toEqual(EXPECTED_PRICES);
        for (const price of prices) {
            expect(price).toMatch(/^\$\d+\.\d{2}$/);
        }
    });

    test('TC06: Image présente et libellée pour chaque produit', async ({page}) => {
        // 1. Se connecter et afficher le catalogue.
        await page.goto('https://www.saucedemo.com/');
        await page.getByRole('textbox', {name: 'Username'}).fill('standard_user');
        await page.getByLabel('Password').fill('secret_sauce');
        await page.getByRole('button', {name: 'Login'}).click();
        await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');

        // 2. Relever la source et le texte alternatif des images.
        await expect(page.locator('.inventory_item')).toHaveCount(6);
        await expect(page.locator('.inventory_item img')).toHaveCount(6);
        const images = await page.locator('.inventory_item img').evaluateAll((nodes) =>
            nodes.map((node) => ({src: node.getAttribute('src'), alt: node.getAttribute('alt')}))
        );
        console.log(`Images affichées : ${JSON.stringify(images)}`);

        // 3. Vérifier que chaque image est chargée depuis les ressources et décrit son produit.
        expect(images).toHaveLength(6);
        images.forEach((image, index) => {
            expect(image.src).toContain('/assets/');
            expect(image.alt).toBe(EXPECTED_NAMES[index]);
        });
    });

    test('TC07: Bouton d`ajout présent sur chaque produit', async ({page}) => {
        // 1. Se connecter et afficher le catalogue.
        await page.goto('https://www.saucedemo.com/');
        await page.getByRole('textbox', {name: 'Username'}).fill('standard_user');
        await page.getByLabel('Password').fill('secret_sauce');
        await page.getByRole('button', {name: 'Login'}).click();
        await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');

        // 2. Relever les boutons d'ajout de la grille.
        await expect(page.locator('.inventory_item')).toHaveCount(6);
        const addButtons = page.getByRole('button', {name: 'Add to cart', exact: true});
        await expect(addButtons).toHaveCount(6);
        const dataTests = await addButtons.evaluateAll((nodes) =>
            nodes.map((node) => node.getAttribute('data-test'))
        );
        console.log(`Boutons d'ajout : ${JSON.stringify(dataTests)}`);

        // 3. Vérifier que chaque bouton repose sur un identifiant stable.
        expect(dataTests).toHaveLength(6);
        dataTests.forEach((value) => expect(value).toMatch(/^add-to-cart-/));
    });

    test('TC08: Aucun badge de panier avec un panier vide', async ({page}) => {
        // 1. Se connecter avec un panier vide et afficher le catalogue.
        await page.goto('https://www.saucedemo.com/');
        await page.getByRole('textbox', {name: 'Username'}).fill('standard_user');
        await page.getByLabel('Password').fill('secret_sauce');
        await page.getByRole('button', {name: 'Login'}).click();
        await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');

        // 2. Vérifier l'absence de badge sur l'en-tête.
        await expect(page.locator('.shopping_cart_badge')).toHaveCount(0);
        await expect(page.locator('.shopping_cart_link')).toBeVisible();

        // 3. Recharger la page et confirmer que le panier reste vide.
        await page.reload();
        await expect(page.locator('.inventory_item')).toHaveCount(6);
        await expect(page.locator('.shopping_cart_badge')).toHaveCount(0);
    });
});
