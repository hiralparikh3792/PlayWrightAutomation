// Playwright Core Package - Playwright is the library that controls browsers and provides the API for browser automation. It is the core package that allows you to interact with web pages, perform actions. Playwright supports multiple browsers, including Chromium, Firefox, and WebKit. It does not include any test runner or assertion library so you can use it with your preferred testing framework or assertion library and so there are no test or expect functions.
// @playwright/test is the test runner built on top of Playwright. It adds test(), expect(), fixtures, parallel runs, retries and reports in HTML format.

import { test, expect } from '@playwright/test';

test.describe('Eventhub', () => {
    test.beforeEach(async ({page}) => {
        await page.goto('https://eventhub.rahulshettyacademy.com/login');

    });
    test('Eventhub login', async ({page}) => {
        await expect(page.getByRole('heading', { name: 'Sign in to EventHub' })).toBeVisible();
        await expect(page.getByPlaceholder('you@email.com')).toBeVisible();
        await expect(page.getByRole('button', {name: 'Sign In'})).toBeVisible();

    });

    test('Eventhub login smoke check', async ({page}) => {
        await expect(page.getByLabel('Password')).toBeVisible();
        await expect(page).toHaveURL(/\/login/);
        await expect(page.getByRole('heading', { name: 'Sign in to EventHub' })).toBeVisible();

    }); 
});