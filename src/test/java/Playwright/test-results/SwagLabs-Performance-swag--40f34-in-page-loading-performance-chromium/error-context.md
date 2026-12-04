# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: SwagLabs\Performance\swag-labs-login-loading.spec.js >> Swag Labs Login Performance >> should measure login page loading performance
- Location: tests\SwagLabs\Performance\swag-labs-login-loading.spec.js:4:5

# Error details

```
Error: expect(received).toBeLessThan(expected)

Expected: < 2000
Received:   2806
```

# Page snapshot

```yaml
- generic [ref=e3]:
  - generic [ref=e4]: Swag Labs
  - main [ref=e5]:
    - form "Login" [ref=e9]:
      - textbox "Username" [ref=e11]
      - textbox "Password" [ref=e13]
      - button "Login" [ref=e15] [cursor=pointer]
    - generic [ref=e17]:
      - generic [ref=e18]:
        - heading "Accepted usernames are:" [level=4] [ref=e19]
        - text: standard_userlocked_out_userproblem_userperformance_glitch_usererror_uservisual_user
      - generic [ref=e20]:
        - heading "Password for all users:" [level=4] [ref=e21]
        - text: secret_sauce
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | 
  3  | test.describe('Swag Labs Login Performance', () => {
  4  |     test('should measure login page loading performance', async ({ page }) => {
  5  |         await page.goto('https://www.saucedemo.com/');
  6  | 
  7  |         // récupérer les métriques Navigation Timing du navigateur
  8  |         const metrics = await page.evaluate(() => {
  9  |             const nav = performance.getEntriesByType('navigation')[0];
  10 |             return {
  11 |                 ttfb: Math.round(nav.responseStart - nav.requestStart), // Time to First Byte
  12 |                 domLoaded: Math.round(nav.domContentLoadedEventEnd - nav.domContentLoadedEventStart), // DOM Content Loaded
  13 |                 pageLoad: Math.round(nav.loadEventEnd - nav.startTime), // Page Load Time
  14 |             };
  15 |         });
  16 | 
  17 |         console.log('Swag Labs Login Performance Metrics:', metrics);
  18 | 
  19 |         // Vérifier que les métriques sont dans des limites acceptables (exemple : TTFB < 200ms, DOM Loaded < 1000ms, Page Load < 2000ms)
  20 |         expect(metrics.ttfb).toBeLessThan(200);
  21 |         expect(metrics.domLoaded).toBeLessThan(1000);
> 22 |         expect(metrics.pageLoad).toBeLessThan(2000);
     |                                  ^ Error: expect(received).toBeLessThan(expected)
  23 |     });
  24 | });
```