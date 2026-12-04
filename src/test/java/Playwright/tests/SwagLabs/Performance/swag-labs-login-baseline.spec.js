const { expect, test } = require('@playwright/test');

const SWAG_LABS_URL = 'https://www.saucedemo.com/';
const PASSWORD = 'secret_sauce';
const CATALOG_URL = '**/inventory.html';
const USERS = ['standard_user', 'performance_glitch_user'];

async function measureLoginAndCatalog(browser, username) {
  const context = await browser.newContext();

  try {
    const page = await context.newPage();
    await page.goto(SWAG_LABS_URL);
    await page.getByRole('textbox', { name: 'Username' }).fill(username);
    await page.getByLabel('Password').fill(PASSWORD);

    const loginStartedAt = performance.now();
    await Promise.all([
      page.waitForURL(CATALOG_URL, { timeout: 30000 }),
      page.getByRole('button', { name: 'Login' }).click(),
    ]);
    const navigationMs = performance.now() - loginStartedAt;

    const catalogStartedAt = performance.now();
    const products = page.locator('.inventory_item');
    await expect(products).toHaveCount(6, { timeout: 30000 });
    await expect(products.last()).toBeVisible({ timeout: 30000 });
    const catalogMs = performance.now() - catalogStartedAt;

    return {
      username,
      loginMs: performance.now() - loginStartedAt,
      navigationMs,
      catalogMs,
    };
  } finally {
    await context.close();
  }
}

test('compare sequential login and catalog timings for standard and glitch users', async ({ browser }) => {
  test.setTimeout(90000);

  const results = [];
  for (const username of USERS) {
    results.push(await measureLoginAndCatalog(browser, username));
  }

  const [standard, glitch] = results;
  const metrics = {
    scenario: 'Sequential single-user baseline: login transition and catalog rendering',
    browserVersion: browser.version(),
    measurementsMs: results,
    deltaMs: {
      login: glitch.loginMs - standard.loginMs,
      navigation: glitch.navigationMs - standard.navigationMs,
      catalog: glitch.catalogMs - standard.catalogMs,
    },
  };

  console.log(`Swag Labs baseline: ${JSON.stringify(metrics)}`);
  await test.info().attach('swag-labs-login-baseline-metrics.json', {
    body: Buffer.from(JSON.stringify(metrics, null, 2)),
    contentType: 'application/json',
  });
});
