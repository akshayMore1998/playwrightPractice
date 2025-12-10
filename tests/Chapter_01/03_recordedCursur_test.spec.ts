import { test, expect } from '@playwright/test';



test('validate the first test case', async ({ page }) => {

    await page.goto('https://www.google.com/')
    await page.getByRole('combobox', { name: 'Search' }).fill('playwright by tester talk')
    await page.getByRole('combobox', { name: 'Search' }).press('Enter');

    await page.waitForTimeout(10000);

    await page.getByRole('link', { name: 'Playwright by Testers Talk' }).click();


    await expect(page).toHaveTitle('Playwright by Testers Talk ✅ - YouTube');


    await expect(page.getByRole('link', { name: '#1 Playwright Tutorial Full' })).toBeVisible();
    await expect(page.getByRole('link', { name: '#2 Playwright API Testing' })).toBeVisible();

    await expect(page.getByLabel('#1 Playwright Tutorial Full').locator('#video-title')).toContainText('#1 Playwright Tutorial Full Course 2025 | Playwright Testing Tutorial');
    await expect(page.getByLabel('#2 Playwright API Testing').locator('#video-title')).toContainText('#2 Playwright API Testing Tutorial Crash Course 2024');
    await expect(page.getByLabel('#2 Playwright API Testing').locator('#video-title')).toContainText('#2 Playwright API Testing Tutorial Crash Course 2024');
    

})