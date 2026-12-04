import { test, expect } from '@playwright/test';

test.describe('Swag Labs Login Performance', () => {
    test('should measure login page loading performance', async ({ page }) => {
        await page.goto('https://www.saucedemo.com/');

        // récupérer les métriques Navigation Timing du navigateur
        const metrics = await page.evaluate(() => {
            const nav = performance.getEntriesByType('navigation')[0];
            return {
                ttfb: Math.round(nav.responseStart - nav.requestStart), // Time to First Byte
                domLoaded: Math.round(nav.domContentLoadedEventEnd - nav.domContentLoadedEventStart), // DOM Content Loaded
                pageLoad: Math.round(nav.loadEventEnd - nav.startTime), // Page Load Time
            };
        });

        console.log('Swag Labs Login Performance Metrics:', metrics);

        // Vérifier que les métriques sont dans des limites acceptables (exemple : TTFB < 200ms, DOM Loaded < 1000ms, Page Load < 2000ms)
        expect(metrics.ttfb).toBeLessThan(200);
        expect(metrics.domLoaded).toBeLessThan(1000);
        expect(metrics.pageLoad).toBeLessThan(2000);
    });
});