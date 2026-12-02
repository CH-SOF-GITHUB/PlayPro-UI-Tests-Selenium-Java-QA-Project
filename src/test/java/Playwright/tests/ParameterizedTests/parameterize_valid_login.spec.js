import {test, expect} from '@playwright/test';

/**
 * Jeu de données des comptes valides de SauceDemo.
 * Chaque entrée alimente un test de connexion valide distinct.
 */
const VALID_LOGINS = [
    {username: 'standard_user', password: 'secret_sauce', profile: 'compte nominal'},
    {username: 'problem_user', password: 'secret_sauce', profile: 'images produit dégradées'},
    {username: 'performance_glitch_user', password: 'secret_sauce', profile: 'latence élevée'},
    {username: 'error_user', password: 'secret_sauce', profile: 'erreurs aléatoires'},
    {username: 'visual_user', password: 'secret_sauce', profile: 'défauts visuels'},
];

test.describe('Connexion valide paramétrée', () => {
    for (const {username, password, profile} of VALID_LOGINS) {
        test(`Connexion valide avec ${username} (${profile})`, async ({page}) => {
            // TODO: implémenter le scénario de connexion valide.
            await page.goto('/');

            await page.fill('#user-name', username);
            await page.fill('#password', password);
            await page.getByRole('button', {name: 'Login'}).click();

            await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
            await expect(page.locator('[data-test="title"]')).toBeVisible();
            await expect(page.locator('[data-test="title"]')).toHaveText("Products");
            await expect(page.locator('.inventory_item')).toHaveCount(6);
        });
    }
});
