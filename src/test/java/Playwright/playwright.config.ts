import {defineConfig, devices} from '@playwright/test';
import {defineBddConfig, cucumberReporter} from 'playwright-bdd';
/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
// import dotenv from 'dotenv';
// import path from 'path';
// dotenv.config({ path: path.resolve(__dirname, '.env') });

// @ts-ignore
// @ts-ignore
/**
 * See https://playwright.dev/docs/test-configuration.
 */

/**
 * Use defineBddConfig to tell Playwright where your .feature nd step definitions
 */
const bddTestDir = defineBddConfig({
    features: 'tests/BDD/features/**/*.feature',
    steps: 'tests/BDD/steps/**/*.ts'
});

export default defineConfig({
    testDir: './tests',
    /* Run tests in files in parallel */
    fullyParallel: true,
    /* Fail the build on CI if you accidentally left test.only in the source code. */
    forbidOnly: !!process.env.CI,
    /* Retry on CI only */
    retries: process.env.CI ? 2 : 0,
    /* Opt out of parallel tests on CI. */
    workers: process.env.CI ? 1 : undefined,
    /* Reporter to use: Format HTML and Allure */
    reporter: [
        ["line"],
        ["html"],
        [
            "allure-playwright",
            {
                resultsDir: "allure-results",
            },
        ],
        // Generate Playwright bdd reports
        cucumberReporter('html', {outputFile: 'tests/BDD/cucumber-report/index.html'}),
        cucumberReporter('json', {outputFile: 'tests/BDD/cucumber-report/report.json'}),
        // Generate Playwright Awesome report
        ['./config/my-awesome-reporter.ts', {outputFile: 'test-reports/playwright-awesome-report.xlsx'}],
    ],
    // Déclarer les deux fichiers de nettoyage global
    globalSetup: './global-setup.ts',
    globalTeardown: './global-teardown.ts',
    /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
    use: {
        /* Base URL to use in actions like `await page.goto('')`. */
        baseURL: 'https://www.saucedemo.com',

        /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
        trace: 'on-first-retry',
        // Takes a screenshot automatically at the end of every test (pass or fail) /test-results
        screenshot: "on",
        // Mode headless obligatoire en CI (GitHub Actions), visible en local
        headless: !!process.env.CI
    },
    // Arrête l'exécution proprement après 1 heure pour permettre aux reporters de générer le rapport
    globalTimeout: 60 * 60 * 1000,
    /* Configure projects for major browsers */
    projects: [
        // 1. Projet dédié aux tests API
        {
            name: 'API-Tests',
            testDir: './tests/API-Testing',
            use: {
                baseURL: 'https://restful-booker.herokuapp.com',
                extraHTTPHeaders: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json',
                },
            },
        },
        // 2. Projet dédié aux tests Behavior Driven Development (BDD + Cucumber)
        {
            name: 'bdd',
            testDir: bddTestDir,
            use: {
                ...devices['Desktop Chrome'],
                channel: 'chrome',
                baseURL: 'https://www.saucedemo.com'
            }
        },
        // 3. Projet dédié aux tests LambdaTest Cloud
        {
            name: 'LambdaTest',
            testDir: './tests/LambdaTest',
            use: {
                browserName: 'chromium', // Playwright utilise 'chromium', 'firefox' ou 'webkit'
                channel: 'chrome',
            },
        },
        {
            name: 'LambdaTest',
            testDir: './tests/LambdaTest',
            use: {
                browserName: 'chromium',
                channel: 'msedge',
            },
        },
        // 4. Projet Local
        {
            name: 'chromium',
            testIgnore: [/.*API-Testing.*/, '**/BDD/**', /.*LambdaTest.*/],
            use: {
                ...devices['Desktop Chrome'],
                // channel: 'chromium',
                launchOptions: {
                    args: ['--disable-gpu'],
                },
            },
        },

        //{
        //    name: 'firefox',
        //    use: {...devices['Desktop Firefox']},
        //},

        //{
        //    name: 'webkit',
        //    use: {...devices['Desktop Safari']},
        //},

        /* Test against mobile viewports. */
        // {
        //   name: 'Mobile Chrome',
        //   use: { ...devices['Pixel 5'] },
        // },
        // {
        //   name: 'Mobile Safari',
        //   use: { ...devices['iPhone 12'] //},
        // },

        /* Test against branded browsers. */
        //{
        //    name: 'Microsoft Edge',
        //    use: {...devices['Desktop Edge'], channel: 'msedge'},
        //},
        {
            name: 'Google Chrome',
            testIgnore: [/.*API-Testing.*/, '**/BDD/**', /.*LambdaTest.*/],
            use: {...devices['Desktop Chrome'], channel: 'chrome'},
        },
    ],

    /* Run your local dev server before starting the tests */
    // webServer: {
    //   command: 'npm run start',
    //   url: 'http://localhost:3000',
    //   reuseExistingServer: !process.env.CI,
    // },
});
