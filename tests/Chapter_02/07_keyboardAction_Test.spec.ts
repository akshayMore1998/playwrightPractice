import {test,expect} from '@playwright/test';

test('Keyboad Actions',async({page})=>{

    //Enter Aaxtion for  keyboad

    await page.goto('https://www.google.com/')

    await page.getByLabel('Search',{exact:true}).first().click();
    await page.getByLabel('Search',{exact:true}).first().fill('Playwright by Testers Talk');
   await page.getByLabel('Search',{exact:true}).first().press('Enter');

     

   await page.getByLabel('Search',{exact:true}).first().click();
   await page.keyboard.press('Control+A');
    await page.keyboard.press('Delete');

})