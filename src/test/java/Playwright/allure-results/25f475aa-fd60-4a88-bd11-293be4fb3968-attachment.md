# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: SwagLabs\lt.spec.ts >> Recherche TestMu AI sur DuckDuckGo (LambdaTest)
- Location: tests\SwagLabs\lt.spec.ts:4:1

# Error details

```
Error: browserType.connect: WebSocket error: wss://cdp.lambdatest.com/playwright 400 Bad Request
{"status":400,"value":{"message":"c7bb160d3c11e902cc557ae9c2afb466: Geo-Location is not supported with the tunnel, Please set tunnel as false. Note: For TestCafe geo proxy is not supported"}}

Call log:
  - <ws connecting> wss://cdp.lambdatest.com/playwright
  - <ws unexpected response> wss://cdp.lambdatest.com/playwright 400 Bad Request
{"status":400,"value":{"message":"c7bb160d3c11e902cc557ae9c2afb466: Geo-Location is not supported with the tunnel, Please set tunnel as false. Note: For TestCafe geo proxy is not supported"}}
  - <ws error> wss://cdp.lambdatest.com/playwright error WebSocket was closed before the connection was established
  - <ws connect error> wss://cdp.lambdatest.com/playwright WebSocket was closed before the connection was established
  - <ws disconnected> wss://cdp.lambdatest.com/playwright code=1006 reason=

```

# Test source

```ts
  1  | import {chromium} from 'playwright';
  2  | import {test, expect} from '@playwright/test';
  3  | 
  4  | test('Recherche TestMu AI sur DuckDuckGo (LambdaTest)', async ({}) => {
  5  |     const capability = {
  6  |         "browserName": "Chrome",
  7  |         "browserVersion": "158.0",
  8  |         "LT:Options": {
  9  |             "geoLocation": "TN",
  10 |             "timezone": "Tunis",
  11 |             "video": true,
  12 |             "user": "chakerbensaid1mockinbox",
  13 |             "accessKey": "LT_95A1XnCh8ufgFfPUKZopTAeKO2zVnbTmMoeGuTU33qLEIzW",
  14 |             "platform": "Windows 10",
  15 |             "network": true,
  16 |             "build": "Playwright Build",
  17 |             "name": "Playwright Test For Windows 10 Chrome 158",
  18 |             "tunnel": true,
  19 |             "console": true,
  20 |             "accessibility": true,
  21 |             "smartUIProjectName": "Playwright Smart UI"
  22 |         }
  23 |     }
  24 | 
  25 |     /*const browser = await chromium.connect({
  26 |         wsEndpoint: `wss://cdp.lambdatest.com/playwright?capabilities=${encodeURIComponent(JSON.stringify(capability))}`
  27 |     })*/
> 28 |     const browser = await chromium.connect(
     |                                    ^ Error: browserType.connect: WebSocket error: wss://cdp.lambdatest.com/playwright 400 Bad Request
  29 |         `wss://cdp.lambdatest.com/playwright?capabilities=${encodeURIComponent(JSON.stringify(capability))}`
  30 |     );
  31 | 
  32 |     const page = await browser.newPage();
  33 | 
  34 |     await page.goto('https://duckduckgo.com');
  35 | 
  36 |     const element = page.locator('[name="q"]');
  37 |     await element.click();
  38 |     await element.fill('TestMu AI');
  39 |     await element.press('Enter');
  40 |     const title = await page.title();
  41 | 
  42 |     try {
  43 |         expect(title).toEqual('TestMu AI at DuckDuckGo');
  44 | 
  45 |         // Mark the test as completed or failed
  46 |         await page.evaluate(_ => {
  47 |         }, `lambdatest_action: ${JSON.stringify({
  48 |             action: 'setTestStatus',
  49 |             arguments: {status: 'passed', remark: 'Title matched'}
  50 |         })}`);
  51 |     } catch (e) {
  52 |         await page.evaluate(_ => {
  53 |         }, `lambdatest_action: ${JSON.stringify({
  54 |             action: 'setTestStatus',
  55 |             arguments: {status: 'failed', remark: 'Title not matched'}
  56 |         })}`);
  57 |     }
  58 | 
  59 |     await browser.close();
  60 | });
```