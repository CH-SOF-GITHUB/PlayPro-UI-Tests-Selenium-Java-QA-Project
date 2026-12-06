// spec: specs/swag-labs-ui-testing.md
// seed: tests/seed.spec.ts
import {expect, test} from '@playwright/test';

//const SWAG_LABS_URL = 'https://www.saucedemo.com/';
const EXPECTED_NAMES_A_TO_Z = [
    'Sauce Labs Backpack',
    'Sauce Labs Bike Light',
    'Sauce Labs Bolt T-Shirt',
    'Sauce Labs Fleece Jacket',
    'Sauce Labs Onesie',
    'Test.allTheThings() T-Shirt (Red)',
];

const EXPECTED_NAMES_LOW_TO_HIGH = [
    'Sauce Labs Onesie',
    'Sauce Labs Bike Light',
    'Sauce Labs Bolt T-Shirt',
    'Test.allTheThings() T-Shirt (Red)',
    'Sauce Labs Backpack',
    'Sauce Labs Fleece Jacket',
]

const EXPECTED_NAMES_HIGH_TO_LOW = [
    'Sauce Labs Fleece Jacket',
    'Sauce Labs Backpack',
    'Sauce Labs Bolt T-Shirt',
    'Test.allTheThings() T-Shirt (Red)',
    'Sauce Labs Bike Light',
    'Sauce Labs Onesie'
]

const EXPECTED_SORT_OPTIONS = [
    {value: 'az', label: 'Name (A to Z)'},
    {value: 'za', label: 'Name (Z to A)'},
    {value: 'lohi', label: 'Price (low to high)'},
    {value: 'hilo', label: 'Price (high to low)'},
];

test.describe('Tri du catalogue', () => {
    test.beforeEach(async ({page}) => {
        await page.goto('/');
        await page.getByRole('textbox', {name: 'Username'}).fill('standard_user');
        await page.getByLabel('Password').fill('secret_sauce');
        await page.getByRole('button', {name: 'Login'}).click();

        await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
    });

    test('TC01: Quatre options de tri et ordre alphabétique par défaut', async ({page}) => {
        const sort = page.locator('select.product_sort_container');
        await expect(sort).toBeVisible();

        const names = await page.locator('.inventory_item_name').allInnerTexts();
        names.map((name, index) => {
            console.log("Name of product ", index, " : ", name);
        });
        expect(names[0]).toBe('Sauce Labs Backpack');
        console.log("First Catalog's Item : " + names[0]);
        expect(names[names.length - 1]).toBe('Test.allTheThings() T-Shirt (Red)');
        console.log("Last Catalog's Item : " + names[names.length - 1]);
        expect(names).toHaveLength(6);
        expect(names).toEqual([...EXPECTED_NAMES_A_TO_Z].sort());
    });

    test('TC02: Tri des noms par ordre décroissant', async ({page}) => {
        const sort = page.locator('select.product_sort_container');
        await sort.selectOption(EXPECTED_SORT_OPTIONS[1]['value']);

        await expect(sort).toHaveValue('za');
        const names = await page.locator('.inventory_item_name').allInnerTexts();
        expect(names[0]).toBe('Test.allTheThings() T-Shirt (Red)');
        console.log("First Catalog's Item : " + names[0]);
        expect(names[names.length - 1]).toBe('Sauce Labs Backpack');
        console.log("Last Catalog's Item : " + names[names.length - 1]);
        expect(names).toEqual([...EXPECTED_NAMES_A_TO_Z].reverse());
    });

    test('TC03: Tri des prix par ordre croissant', async ({page}) => {
        const sort = page.locator('select.product_sort_container');
        await sort.selectOption(EXPECTED_SORT_OPTIONS[2]['value']);

        await expect(sort).toHaveValue('lohi');
        const names = await page.locator('.inventory_item_name').allInnerTexts();
        expect(names[0]).toBe('Sauce Labs Onesie');
        console.log("First Catalog's Item : " + names[0]);
        expect(names[names.length - 1]).toBe('Sauce Labs Fleece Jacket');
        console.log("Last Catalog's Item : " + names[names.length - 1]);
        expect(names).toEqual([...EXPECTED_NAMES_LOW_TO_HIGH]);
        const prices = await page.locator('.inventory_item_price').allInnerTexts();
        expect(prices).toHaveLength(6);
        for (const price of prices) {
            expect(price).toMatch(/^\$\d+\.\d{2}$/);
        }

        expect(prices[0]).toBe('$7.99');
        expect(prices[prices.length - 1]).toBe('$49.99');
    });

    test('TC04: Tri des prix par ordre décroissant', async ({page}) => {
        const sort = page.locator('select.product_sort_container');
        await sort.selectOption(EXPECTED_SORT_OPTIONS[3]['value']);

        await expect(sort).toHaveValue('hilo');
        const names = await page.locator('.inventory_item_name').allInnerTexts();
        expect(names[0]).toBe('Sauce Labs Fleece Jacket');
        console.log("First Catalog's Item : " + names[0]);
        expect(names[names.length - 1]).toBe('Sauce Labs Onesie');
        console.log("Last Catalog's Item : " + names[names.length - 1]);
        expect(names).toEqual([...EXPECTED_NAMES_HIGH_TO_LOW]);
        const prices = await page.locator('.inventory_item_price').allInnerTexts();
        expect(prices).toHaveLength(6);
        for (const price of prices) {
            expect(price).toMatch(/^\$\d+\.\d{2}$/);
        }

        expect(prices[0]).toBe('$49.99');
        expect(prices[prices.length - 1]).toBe('$7.99');
    });

    test('TC05: Comportement du tri après rechargement du catalogue', async ({page}) => {
        const sort = page.locator('select.product_sort_container');
        await sort.selectOption('za');
        await expect(sort).toHaveValue('za');

        await page.reload();

        await expect(page.locator('.inventory_item')).toHaveCount(6);
        const reloadedSortValue = await sort.inputValue();
        expect(reloadedSortValue).toEqual('az');
        const reloadedNames = await page.locator('.inventory_item_name').allInnerTexts();
        expect(reloadedNames).toEqual(EXPECTED_NAMES_A_TO_Z);

        await sort.selectOption('az');
        await expect(sort).toHaveValue('az');

        await page.reload();

        await expect(page.locator('.inventory_item')).toHaveCount(6);
        await expect(sort).toHaveValue('az');
        const names = await page.locator('.inventory_item_name').allInnerTexts();
        expect(names).toEqual(EXPECTED_NAMES_A_TO_Z);
    });
});
