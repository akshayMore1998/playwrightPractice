import {test,expect} from '@playwright/test';

test('iframe drag and drop test',async({page})=>{

    //left button click
    await page.goto('https://www.google.com/search?q=playwright+by+testestalk')

    //middle button click 
    // await page.getByRole('link',{name:'Playwright by Testers Talk'}).first().click({button:'left' });
     await page.getByRole('link',{name:'Playwright by Testers Talk'}).first().click({button:'middle' });

     //mouse hove 

     await page.getByLabel('').hover();

     


})