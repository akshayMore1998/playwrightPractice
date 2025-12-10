import{test,expect} from '@playwright/test'

test('Timeouts in playwrigt ',async({page})=>{

    test.setTimeout(1*60*1000);
   
   //set global timeout in config.ts 
   //set local timeout 
   await page.waitForTimeout(60000);

   await page.goto('',{timeout:50000});

   await page.getByLabel('').click({timeout:2000});

})