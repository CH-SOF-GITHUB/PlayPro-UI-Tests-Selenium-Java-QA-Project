import {test, expect} from "@playwright/test";
import {describe} from "node:test";

/**
 * Jeu de données des comptes valides de SauceDemo.
 * Chaque entrée alimente un test de connexion valide distinct.
 */

const INVALID_LOGINS = [
    {
        scenario: 'Utilisateur bloqué',
        username: 'locked_out_user',
        password: 'secret_sauce',
        errorMsg: 'Epic sadface: Sorry, this user has been locked out.'
    },
    {
        scenario: 'Mot de passe incorrect - standard_user',
        username: 'standard_user',
        password: 'wrong_pass',
        errorMsg: 'Epic sadface: Username and password do not match any user in this service'
    },
    {
        scenario: 'Mot de passe incorrect - problem_user',
        username: 'problem_user',
        password: 'wrong_pass',
        errorMsg: 'Epic sadface: Username and password do not match any user in this service'
    },
    {
        scenario: 'Mot de passe incorrect - visual_user',
        username: 'visual_user',
        password: 'wrong_pass',
        errorMsg: 'Epic sadface: Username and password do not match any user in this service'
    },
    {
        scenario: 'Utilisateur inexistant',
        username: 'unknown_user',
        password: 'secret_sauce',
        errorMsg: 'Epic sadface: Username and password do not match any user in this service'
    },
    {
        scenario: 'Utilisateur et mot de passe inexistants',
        username: 'unknown_user',
        password: 'wrong_pass',
        errorMsg: 'Epic sadface: Username and password do not match any user in this service'
    },
    {scenario: 'Les deux champs vides', username: '', password: '', errorMsg: 'Epic sadface: Username is required'},
    {
        scenario: 'Username vide, password renseigné',
        username: '',
        password: 'secret_sauce',
        errorMsg: 'Epic sadface: Username is required'
    },
    {
        scenario: 'Password vide - standard_user',
        username: 'standard_user',
        password: '',
        errorMsg: 'Epic sadface: Password is required'
    },
    {
        scenario: 'Password vide - locked_out_user',
        username: 'locked_out_user',
        password: '',
        errorMsg: 'Epic sadface: Password is required'
    },
    {
        scenario: 'Casse username - première lettre majuscule',
        username: 'Standard_user',
        password: 'secret_sauce',
        errorMsg: 'Epic sadface: Username and password do not match any user in this service'
    },
    {
        scenario: 'Casse username - tout en majuscules',
        username: 'STANDARD_USER',
        password: 'secret_sauce',
        errorMsg: 'Epic sadface: Username and password do not match any user in this service'
    },
    {
        scenario: 'Casse password - Secret_Sauce',
        username: 'standard_user',
        password: 'Secret_Sauce',
        errorMsg: 'Epic sadface: Username and password do not match any user in this service'
    },
    {
        scenario: 'Casse password - SECRET_SAUCE',
        username: 'standard_user',
        password: 'SECRET_SAUCE',
        errorMsg: 'Epic sadface: Username and password do not match any user in this service'
    },
    {
        scenario: 'Espace avant le username',
        username: ' standard_user',
        password: 'secret_sauce',
        errorMsg: 'Epic sadface: Username and password do not match any user in this service'
    },
    {
        scenario: 'Espace après le username',
        username: 'standard_user ',
        password: 'secret_sauce',
        errorMsg: 'Epic sadface: Username and password do not match any user in this service'
    },
    {
        scenario: 'Espace dans le password',
        username: 'standard_user',
        password: ' secret_sauce ',
        errorMsg: 'Epic sadface: Username and password do not match any user in this service'
    },
    {
        scenario: 'Username composé uniquement d`espaces',
        username: '    ',
        password: 'secret_sauce',
        errorMsg: 'Epic sadface: Username and password do not match any user in this service'
    }
]

test.describe("Connexion invalide paramétrée", () => {
    INVALID_LOGINS.forEach(({scenario, username, password, errorMsg}, index) => {
        test(`Connexion invalide -> (${scenario}) : ${index + 1} avec (${username})`, async ({page}) => {
            await page.goto('/');

            await page.fill('#user-name', username);
            await page.fill('#password', password);
            await page.getByRole('button', {name: 'Login'}).click();

            await expect(page.locator('[data-test="error"]')).toBeVisible();
            await expect(page.locator('[data-test="error-button"]')).toHaveText(errorMsg);
        });
    });
});
