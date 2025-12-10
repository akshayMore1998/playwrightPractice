import { test, expect } from '@playwright/test';

test('codegen test case', async ({ page }) => {
  await page.goto('https://www.youtube.com/');
  await page.getByRole('combobox', { name: 'Search' }).click();
  await page.getByRole('combobox', { name: 'Search' }).fill('Playwright By Tester Talk');
  await page.getByRole('combobox', { name: 'Search' }).press('Enter');
  await page.getByRole('link', { name: 'Playwright by Testers Talk ✅' }).click();
  await page.locator('#movie_player video').click();
  await expect(page.locator('#header-description')).toContainText('Playwright by Testers Talk ✅');
});