import {test, expect} from "@playwright/test";

import connectToBrowser from "../../utils/setup";
import teardown from '../../utils/teardown';
import capabilities from '../../config/capabilities';

test('Lambdatest Example Test', async ({browserName, channel}) => {

    // 1. Trouver la capability qui correspond au projet Playwright en cours
    const targetBrowser = channel === 'msedge' ? 'MicrosoftEdge' : 'Chrome';

    const capability = capabilities.find((cap) => cap.browserName === targetBrowser);

    if (!capability) {
        throw new Error(`No Capability Found With Browser: ${browserName}`);
    }

    // 2. Se connecter à LambdaTest avec cet objet unique
    const browser = await connectToBrowser(capability);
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

    await teardown(page, browser);
});