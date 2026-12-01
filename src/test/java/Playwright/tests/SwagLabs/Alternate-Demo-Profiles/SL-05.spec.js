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

test.describe('TC01: Profils de démonstration alternatifs et rendu associé', () => {
    test('Catalogue utilisable avec problem_user', async ({page}) => {
        // 1. Se connecter avec `problem_user` dans un contexte propre.
        await page.goto('https://www.saucedemo.com/');
        await page.getByRole('textbox', {name: 'Username'}).fill('problem_user');
        await page.getByLabel('Password').fill('secret_sauce');
        await page.getByRole('button', {name: 'Login'}).click();

        // 2. Observer le catalogue : il doit rester navigable malgré les images dégradées.
        await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
        await expect(page.locator('.inventory_item')).toHaveCount(6);
        await page.getByRole('button', {name: 'Add to cart', exact: true}).first().click();
        await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
        await expect(page.locator('[data-test="error"]')).toHaveCount(0);
    });

    test('TC02: Catalogue utilisable avec visual_user', async ({page}) => {
        // 1. Se connecter avec `visual_user` dans un contexte propre.
        await page.goto('https://www.saucedemo.com/');
        await page.getByRole('textbox', {name: 'Username'}).fill('visual_user');
        await page.getByLabel('Password').fill('secret_sauce');
        await page.getByRole('button', {name: 'Login'}).click();

        // 2. Observer le catalogue : les défauts visuels et de prix ne doivent pas bloquer l'interaction.
        await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
        await expect(page.locator('.inventory_item')).toHaveCount(6);

        // 3. Relever la source des images dès que le catalogue est rendu.
        const source = await page.locator('.inventory_item img').first().getAttribute('src');

        // 4. Documenter l'écart attendu par rapport au profil standard.
        console.log(`Source de la premiére image visual_user" : ${JSON.stringify(source)} ,la seule qui est dégradé`);
        expect(source).toContain('sl-404');
    });

    test('TC03: Connexion latente mais fonctionnelle avec performance_glitch_user', async ({page}) => {
        test.setTimeout(60000);

        // 1. Se connecter avec `performance_glitch_user` dans un contexte propre.
        await page.goto('https://www.saucedemo.com/');
        await page.getByRole('textbox', {name: 'Username'}).fill('performance_glitch_user');
        await page.getByLabel('Password').fill('secret_sauce');
        const start = Date.now();
        await page.getByRole('button', {name: 'Login'}).click();

        // 2. Attendre le catalogue sans imposer de seuil de performance, puis vérifier l'usage normal.
        await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html', {timeout: 30000});
        console.log(`Délai de connexion performance_glitch_user : ${Date.now() - start} ms`);
        await expect(page.locator('.inventory_item')).toHaveCount(6, {timeout: 30000});
        await page.getByRole('button', {name: 'Add to cart', exact: true}).first().click();
        await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
    });

    test('TC04: Catalogue utilisable avec error_user', async ({page}) => {
        // 1. Se connecter avec `error_user` dans un contexte propre.
        await page.goto('https://www.saucedemo.com/');
        await page.getByRole('textbox', {name: 'Username'}).fill('error_user');
        await page.getByLabel('Password').fill('secret_sauce');
        await page.getByRole('button', {name: 'Login'}).click();

        // 2. Observer le catalogue et poursuivre vers le panier puis la commande.
        await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
        await expect(page.locator('.inventory_item')).toHaveCount(6);
        await page.getByRole('button', {name: 'Add to cart', exact: true}).first().click();
        await page.locator('.shopping_cart_link').click();
        await page.getByRole('button', {name: 'Checkout'}).click();

        // 3. Consigner les éventuels messages d’erreur aléatoires sans échouer sur un défaut attendu.
        await page.getByRole('button', {name: 'Continue'}).click();
        const messages = await page.locator('[data-test="error"]').allInnerTexts();
        console.log(`Messages error_user pendant la navigation : ${JSON.stringify(messages)}`);
        await expect(page).toHaveURL('https://www.saucedemo.com/checkout-step-one.html');
    });

    test('TC05: Images 404 attendues pour problem_user', async ({page}) => {
        // 1. Se connecter avec `problem_user`.
        await page.goto('https://www.saucedemo.com/');
        await page.getByRole('textbox', {name: 'Username'}).fill('problem_user');
        await page.getByLabel('Password').fill('secret_sauce');
        await page.getByRole('button', {name: 'Login'}).click();

        // 2. Relever la source des images dès que le catalogue est rendu.
        await expect(page.locator('.inventory_item')).toHaveCount(6);
        const sources = await page.locator('.inventory_item img').evaluateAll((images) =>
            images.map((image) => image.getAttribute('src'))
        );

        // 3. Documenter l'écart attendu par rapport au profil standard.
        console.log(`Sources d'images problem_user : ${JSON.stringify(sources)}`);
        expect(sources).toHaveLength(6);
        expect(sources.every((src) => src.includes('sl-404'))).toBe(true);
    });

    test('TC06: Défauts visuels attendus pour visual_user', async ({page}) => {
        // 1. Se connecter avec `visual_user`.
        await page.goto('https://www.saucedemo.com/');
        await page.getByRole('textbox', {name: 'Username'}).fill('visual_user');
        await page.getByLabel('Password').fill('secret_sauce');
        await page.getByRole('button', {name: 'Login'}).click();

        // 2. Relever la première image et les prix affichés dès que le catalogue est rendu.
        await expect(page.locator('.inventory_item')).toHaveCount(6);
        const firstImage = await page.locator('.inventory_item img').first().getAttribute('src');
        const prices = await page.locator('.inventory_item_price').allInnerTexts();

        // 3. Documenter les anomalies visuelles sans les qualifier de régression fonctionnelle.
        console.log(`Première image visual_user : ${firstImage}`);
        console.log(`Prix visual_user : ${JSON.stringify(prices)}`);
        expect(firstImage).toContain('sl-404');
        expect(prices).toHaveLength(6);
        expect(prices.every((price) => price.startsWith('$'))).toBe(true);
        expect(prices).not.toEqual(EXPECTED_PRICES);
    });

    test('TC06: Noms et prix conformes avec performance_glitch_user', async ({page}) => {
        test.setTimeout(60000);

        // 1. Se connecter avec `performance_glitch_user`.
        await page.goto('https://www.saucedemo.com/');
        await page.getByRole('textbox', {name: 'Username'}).fill('performance_glitch_user');
        await page.getByLabel('Password').fill('secret_sauce');
        await page.getByRole('button', {name: 'Login'}).click();

        // 2. Comparer les données du catalogue à la référence `standard_user`.
        await expect(page.locator('.inventory_item')).toHaveCount(6, {timeout: 30000});
        expect(await page.locator('.inventory_item_name').allInnerTexts()).toEqual(EXPECTED_NAMES);
        expect(await page.locator('.inventory_item_price').allInnerTexts()).toEqual(EXPECTED_PRICES);
    });

    test('TC07: Noms et prix conformes avec error_user', async ({page}) => {
        // 1. Se connecter avec `error_user`.
        await page.goto('https://www.saucedemo.com/');
        await page.getByRole('textbox', {name: 'Username'}).fill('error_user');
        await page.getByLabel('Password').fill('secret_sauce');
        await page.getByRole('button', {name: 'Login'}).click();

        // 2. Comparer les données du catalogue à la référence `standard_user`.
        await expect(page.locator('.inventory_item')).toHaveCount(6);
        expect(await page.locator('.inventory_item_name').allInnerTexts()).toEqual(EXPECTED_NAMES);
        expect(await page.locator('.inventory_item_price').allInnerTexts()).toEqual(EXPECTED_PRICES);
    });
});
