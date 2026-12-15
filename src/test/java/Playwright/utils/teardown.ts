import {Page, Browser} from "playwright";

const teardown = async (page: Page, browser: Browser) => {
    await page.close();
    await browser.close();
};

export default teardown;