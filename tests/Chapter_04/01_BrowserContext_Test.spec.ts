import {test,expect} from '@playwright/test'

test('Multiple browser tabs in playwright session',async({page,browser})=>{


     await page.goto('https://www.google.com/')
    await page.getByRole('combobox', { name: 'Search' }).fill('playwright by tester talk')
    await page.getByRole('combobox', { name: 'Search' }).press('Enter');


  

    const context2=await browser.newContext()
     const page2=await context2.newPage();

     
     await page2.goto('https://www.google.com/')
    await page2.getByRole('combobox', { name: 'Search' }).fill('playwright by tester talk')
    await page2.getByRole('combobox', { name: 'Search' }).press('Enter');



    //create new tab 

      const newTab=await context2.newPage();

        await newTab.goto('https://www.google.com/')
    await newTab.getByRole('combobox', { name: 'Search' }).fill('playwright by tester talk')
    await newTab.getByRole('combobox', { name: 'Search' }).press('Enter');

})