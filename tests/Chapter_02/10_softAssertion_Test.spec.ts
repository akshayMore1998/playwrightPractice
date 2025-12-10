import { test, expect } from '@playwright/test';

test('Soft  Assertion Test', async ({ page }) => {

 
    await page.goto('https://www.youtube.com/')

    //visible or not
    await expect( page.getByPlaceholder('Search',{exact:true}).first()).toBeVisible();

    //checked or not

    //editable or not 

    await expect( page.getByPlaceholder('Search',{exact:true}).first()).toBeEditable();

    //enable or not 
    await expect( page.getByPlaceholder('Search',{exact:true}).first()).toBeEnabled();

    //empty or not
    await expect( page.getByPlaceholder('Search',{exact:true}).first()).toBeEmpty();


    //verify url page title and text and no of elements 

    await page.getByPlaceholder('Search',{exact:true}).first().fill('Playwright by Testers Talk');
   await page.getByPlaceholder('Search',{exact:true}).press('Enter');
    // await page.keyboard.press('Enter');
    await expect.soft(page).toHaveURL('https://www.youtube.com/results?search_query=Playwright+by+Testers+Talk')

    await expect(page).toHaveTitle('Playwright by Testers Talk - YouTube');
})