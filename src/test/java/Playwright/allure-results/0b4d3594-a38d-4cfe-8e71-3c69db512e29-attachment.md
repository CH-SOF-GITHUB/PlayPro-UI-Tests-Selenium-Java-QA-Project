# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: LambdaTest\lt2.spec.ts >> Lambdatest Example Test
- Location: tests\LambdaTest\lt2.spec.ts:7:1

# Error details

```
Error: browserType.connect: WebSocket error: wss://cdp.lambdatest.com/playwright 400 Bad Request
{"status":400,"value":{"message":"289be97abfedab990479eedd32f9ada8: Oops, unable to parse capabilities"}}

Call log:
  - <ws connecting> wss://cdp.lambdatest.com/playwright
  - <ws unexpected response> wss://cdp.lambdatest.com/playwright 400 Bad Request
{"status":400,"value":{"message":"289be97abfedab990479eedd32f9ada8: Oops, unable to parse capabilities"}}
  - <ws error> wss://cdp.lambdatest.com/playwright error WebSocket was closed before the connection was established
  - <ws connect error> wss://cdp.lambdatest.com/playwright WebSocket was closed before the connection was established
  - <ws disconnected> wss://cdp.lambdatest.com/playwright code=1006 reason=

```

# Test source

```ts
  1 | import {chromium} from 'playwright';
  2 | 
  3 | const connectToBrowser = async (capability: any) => {
> 4 |     return await chromium.connect(
    |                           ^ Error: browserType.connect: WebSocket error: wss://cdp.lambdatest.com/playwright 400 Bad Request
  5 |         `wss://cdp.lambdatest.com/playwright?capabilities=${encodeURIComponent(JSON.stringify(capability))}`
  6 |     );
  7 | }
  8 | 
  9 | export default connectToBrowser;
```