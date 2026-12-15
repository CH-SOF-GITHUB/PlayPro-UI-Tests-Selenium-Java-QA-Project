import {chromium} from 'playwright';
import {test, expect} from '@playwright/test';

test('Recherche TestMu AI sur DuckDuckGo (LambdaTest)', async ({}) => {
    const capability = {
        "browserName": "Chrome",
        "browserVersion": "158.0",
        "LT:Options": {
            "geoLocation": "TN",
            "timezone": "Tunis",
            "video": true,
            "user": "chakerbensaid1mockinbox",
            "accessKey": "LT_95A1XnCh8ufgFfPUKZopTAeKO2zVnbTmMoeGuTU33qLEIzW",
            "platform": "Windows 10",
            "network": true,
            "build": "Playwright Build",
            "name": "Playwright Test For Windows 10 Chrome 158",
            "tunnel": false,
            "console": true,
            "accessibility": true,
            "smartUIProjectName": "Playwright Smart UI"
        }
    }

    /*const browser = await chromium.connect({
        wsEndpoint: `wss://cdp.lambdatest.com/playwright?capabilities=${encodeURIComponent(JSON.stringify(capability))}`
    })*/
    const browser = await chromium.connect(
        `wss://cdp.lambdatest.com/playwright?capabilities=${encodeURIComponent(JSON.stringify(capability))}`
    );

    const page = await browser.newPage();

    await page.goto('https://duckduckgo.com');

    const element = page.locator('[name="q"]');
    await element.click();
    await element.fill('TestMu AI');
    await element.press('Enter');
    const title = await page.title();

    try {
        expect(title).toEqual('TestMu AI at DuckDuckGo');

        // Mark the test as completed or failed
        await page.evaluate(_ => {
        }, `lambdatest_action: ${JSON.stringify({
            action: 'setTestStatus',
            arguments: {status: 'passed', remark: 'Title matched'}
        })}`);
    } catch (e) {
        await page.evaluate(_ => {
        }, `lambdatest_action: ${JSON.stringify({
            action: 'setTestStatus',
            arguments: {status: 'failed', remark: 'Title not matched'}
        })}`);
    }

    await browser.close();
});