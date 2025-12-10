import { test, expect } from '@playwright/test';



test('validate the first test case', async ({ page }) => {

    await page.goto('https://www.google.com/')
    await page.getByRole('combobox', { name: 'Search' }).fill('playwright by tester talk')
    await page.getByRole('combobox', { name: 'Search' }).press('Enter');

    await page.waitForTimeout(10000);

    await page.getByRole('link', { name: 'Playwright by Testers Talk' }).click();


    await expect(page).toHaveTitle('Playwright by Testers Talk ✅ - YouTube');


})