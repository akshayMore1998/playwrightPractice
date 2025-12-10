import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {

  await test.step('Navigate to URK', async () => {
    await page.goto('https://github.com/');
    await page.getByRole('link', { name: 'Sign in' }).click();
  })

  await test.step('Enter Username and Password', async () => {

    await page.getByRole('textbox', { name: 'Username or email address' }).click();
    await page.getByRole('textbox', { name: 'Username or email address' }).fill('akshay');
    await page.getByRole('textbox', { name: 'Username or email address' }).press('Tab');
    await page.getByRole('textbox', { name: 'Password' }).click();
    await page.getByRole('textbox', { name: 'Password' }).fill('akshay1234');
  })

  await test.step('Click on sign in button', async () => {
    await page.getByRole('button', { name: 'Sign in', exact: true }).click();
    await page.getByText('Incorrect username or').click();
  })

  await test.step('Validate the error msg', async () => {

    await expect(page.getByRole('alert')).toContainText('Incorrect username or password.');
    await expect(page.getByRole('alert')).toContainText('Incorrect username or password.');
  });
})




