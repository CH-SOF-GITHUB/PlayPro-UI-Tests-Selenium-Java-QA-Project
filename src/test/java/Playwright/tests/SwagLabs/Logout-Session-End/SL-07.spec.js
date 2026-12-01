// spec: specs/swag-labs-ui-testing.md
// seed: tests/seed.spec.ts
import {test, expect} from '@playwright/test';

test.describe('Déconnexion et fin de session', () => {
    test('TC01: Retour à la page de connexion après déconnexion via le menu', async ({page}) => {
        // 1. Se connecter avec le compte nominal et ouvrir le menu latéral.
        await page.goto('https://www.saucedemo.com/');
        await page.getByRole('textbox', {name: 'Username'}).fill('standard_user');
        await page.getByLabel('Password').fill('secret_sauce');
        await page.getByRole('button', {name: 'Login'}).click();
        await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
        await page.getByRole('button', {name: 'Open Menu'}).click();

        // 2. Cliquer sur `Logout` dans le menu.
        await page.getByRole('button', {name: 'Logout'}).click();

        // 3. Vérifier le retour immédiat à l'URL de connexion.
        await expect(page).toHaveURL('https://www.saucedemo.com/');
        await expect(page.getByRole('textbox', {name: 'Username'})).toBeVisible();
        await expect(page.getByRole('button', {name: 'Login'})).toBeVisible();
    });

    test('TC02: Formulaire vide et menu refermé après déconnexion', async ({page}) => {
        // 1. Se connecter et ouvrir le menu latéral.
        await page.goto('https://www.saucedemo.com/');
        await page.getByRole('textbox', {name: 'Username'}).fill('standard_user');
        await page.getByLabel('Password').fill('secret_sauce');
        await page.getByRole('button', {name: 'Login'}).click();
        await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
        await page.getByRole('button', {name: 'Open Menu'}).click();
        await expect(page.getByRole('button', {name: 'Logout'})).toBeVisible();

        // 2. Se déconnecter via le menu.
        await page.getByRole('button', {name: 'Logout'}).click();
        await expect(page).toHaveURL('https://www.saucedemo.com/');

        // 3. Vérifier que les champs du formulaire sont vides.
        await expect(page.getByRole('textbox', {name: 'Username'})).toHaveValue('');
        await expect(page.getByLabel('Password')).toHaveValue('');

        // 4. Vérifier que le menu est refermé et qu'aucun message résiduel n'est affiché.
        await expect(page.getByRole('button', {name: 'Close Menu'})).toHaveCount(0);
        await expect(page.locator('#logout_sidebar_link')).toHaveCount(0);
    });

    test('TC03: Aucune donnée de session précédente visible après déconnexion', async ({page}) => {
        // 1. Se connecter et ajouter un produit au panier.
        await page.goto('https://www.saucedemo.com/');
        await page.getByRole('textbox', {name: 'Username'}).fill('standard_user');
        await page.getByLabel('Password').fill('secret_sauce');
        await page.getByRole('button', {name: 'Login'}).click();
        await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
        await page.getByRole('button', {name: 'Add to cart', exact: true}).first().click();
        await expect(page.locator('.shopping_cart_badge')).toHaveText('1');

        // 2. Se déconnecter via le menu.
        await page.getByRole('button', {name: 'Open Menu'}).click();
        await page.getByRole('button', {name: 'Logout'}).click();
        await expect(page).toHaveURL('https://www.saucedemo.com/');

        // 3. Vérifier que le badge, le lien panier et le catalogue de la session précédente ont disparu.
        await expect(page.locator('.shopping_cart_badge')).not.toBeVisible();
        await expect(page.locator('.shopping_cart_link')).not.toBeVisible();
        await expect(page.locator('.inventory_item')).not.toBeVisible();
        await expect(page.getByRole('button', {name: 'Add to cart', exact: true})).not.toBeVisible();
    });

    test("TC04: Refus d'accès à une page protégée par URL directe après déconnexion", async ({page}) => {
        // 1. Se connecter puis se déconnecter via le menu.
        await page.goto('https://www.saucedemo.com/');
        await page.getByRole('textbox', {name: 'Username'}).fill('standard_user');
        await page.getByLabel('Password').fill('secret_sauce');
        await page.getByRole('button', {name: 'Login'}).click();
        await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
        await page.getByRole('button', {name: 'Open Menu'}).click();
        await page.getByRole('button', {name: 'Logout'}).click();
        await expect(page).toHaveURL('https://www.saucedemo.com/');

        // 2. Tenter d'accéder directement à l'inventaire protégé.
        await page.goto('https://www.saucedemo.com/inventory.html');
        // 3. Vérifier le refus d'accès et le message d'erreur de session invalidée.
        await expect(page).toHaveURL('https://www.saucedemo.com/');
        await expect(page.locator('[data-test="error"]')).toHaveText("Epic sadface: You can only access '/inventory.html' when you are logged in.");

        // 4. Tenter d'accéder directement au panier protégé.
        await page.goto('https://www.saucedemo.com/cart.html');
        // 5.
        await expect(page).toHaveURL('https://www.saucedemo.com/');
        await expect(page.locator('[data-test="error"]')).toHaveText("Epic sadface: You can only access '/cart.html' when you are logged in.");

        // 6. Tenter d'accéder directement au checkout étape 1 protégé.
        await page.goto('https://www.saucedemo.com/checkout-step-one.html');
        // 7.
        await expect(page).toHaveURL('https://www.saucedemo.com/');
        await expect(page.locator('[data-test="error"]')).toHaveText("Epic sadface: You can only access '/checkout-step-one.html' when you are logged in.");

        // 8. Tenter d'accéder directement au checkout étape 2 protégé.
        await page.goto('https://www.saucedemo.com/checkout-step-two.html');
        // 9. Vérifier le refus d'accès et le message d'erreur de session invalidée.
        await expect(page).toHaveURL('https://www.saucedemo.com/');
        await expect(page.locator('[data-test="error"]')).toHaveText("Epic sadface: You can only access '/checkout-step-two.html' when you are logged in.");

        // 10. Tenter d'accéder directement au checkout dernier étape protégé.
        await page.goto('https://www.saucedemo.com/checkout-complete.html');
        // 11. Vérifier le refus d'accès et le message d'erreur de session invalidée.
        await expect(page).toHaveURL('https://www.saucedemo.com/');
        await expect(page.locator('[data-test="error"]')).toHaveText("Epic sadface: You can only access '/checkout-complete.html' when you are logged in.");
    });

    test('TC05: Reconnexion nominale après déconnexion', async ({page}) => {
        // 1. Se connecter avec le compte nominal puis ouvrir le menu latéral.
        await page.goto('https://www.saucedemo.com/');
        await page.getByRole('textbox', {name: 'Username'}).fill('standard_user');
        await page.getByLabel('Password').fill('secret_sauce');
        await page.getByRole('button', {name: 'Login'}).click();
        await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');

        // 2. Se déconnecter via le menu.
        await page.getByRole('button', {name: 'Open Menu'}).click();
        await page.getByRole('button', {name: 'Logout'}).click();
        await expect(page).toHaveURL('https://www.saucedemo.com/');

        // 3. Se reconnecter avec le compte nominal.
        await page.getByRole('textbox', {name: 'Username'}).fill('standard_user');
        await page.getByLabel('Password').fill('secret_sauce');
        await page.getByRole('button', {name: 'Login'}).click();

        // 4. Vérifier le retour au catalogue et l'absence de message d'erreur résiduel.
        await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
        await expect(page.locator('.inventory_item')).toHaveCount(6);
        await expect(page.locator('[data-test="error"]')).toHaveCount(0);
        await expect(page.getByRole('button', {name: 'Add to cart', exact: true})).toHaveCount(6);
    });
});
