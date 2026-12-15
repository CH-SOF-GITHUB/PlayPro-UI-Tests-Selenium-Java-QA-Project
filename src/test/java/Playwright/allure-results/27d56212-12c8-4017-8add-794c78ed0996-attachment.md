# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: LambdaTest\lt2.spec.ts >> Lambdatest Example Test
- Location: tests\LambdaTest\lt2.spec.ts:7:1

# Error details

```
Error: No Capability Found With Browser: chromium
```

# Test source

```ts
  1  | import {test, expect} from "@playwright/test";
  2  | 
  3  | import connectToBrowser from "../../utils/setup";
  4  | import teardown from '../../utils/teardown';
  5  | import capabilities from '../../config/capabilities';
  6  | 
  7  | test('Lambdatest Example Test', async ({browserName}) => {
  8  | 
  9  |     // 1. Trouver la capability qui correspond au projet Playwright en cours
  10 |     const capability = capabilities.find(
  11 |         (cap) => cap.browserName.toLowerCase() === browserName.toLowerCase()
  12 |     );
  13 | 
  14 |     if (!capability) {
> 15 |         throw new Error(`No Capability Found With Browser: ${browserName}`);
     |               ^ Error: No Capability Found With Browser: chromium
  16 |     }
  17 | 
  18 |     // 2. Se connecter à LambdaTest avec cet objet unique
  19 |     const browser = await connectToBrowser(capability);
  20 |     const page = await browser.newPage();
  21 | 
  22 |     await page.goto('https://duckduckgo.com');
  23 | 
  24 |     const element = page.locator('[name="q"]');
  25 |     await element.click();
  26 |     await element.fill('TestMu AI');
  27 |     await element.press('Enter');
  28 |     const title = await page.title();
  29 | 
  30 |     try {
  31 |         expect(title).toEqual('TestMu AI at DuckDuckGo');
  32 | 
  33 |         // Mark the test as completed or failed
  34 |         await page.evaluate(_ => {
  35 |         }, `lambdatest_action: ${JSON.stringify({
  36 |             action: 'setTestStatus',
  37 |             arguments: {status: 'passed', remark: 'Title matched'}
  38 |         })}`);
  39 |     } catch (e) {
  40 |         await page.evaluate(_ => {
  41 |         }, `lambdatest_action: ${JSON.stringify({
  42 |             action: 'setTestStatus',
  43 |             arguments: {status: 'failed', remark: 'Title not matched'}
  44 |         })}`);
  45 |     }
  46 | 
  47 |     await teardown(page, browser);
  48 | });
```