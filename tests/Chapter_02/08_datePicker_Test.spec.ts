import { test, expect } from '@playwright/test';

test('Selecting dat value in playwright', async ({ page }) => {

   await page.goto('https://jqueryui.com/datepicker/')

   // const iframe= page.frameLocator('.demo-frame')

   // iframe.locator('#datepicker').fill('10/15/2024');


   //selecting dynamic date from date picker
   // const iframe= page.frameLocator('.demo-frame')

   // await iframe.locator('.ui-datepicker-days-cell-over  ui-datepicker-today').click();


   //select the pas date 

   //  const iframe= page.frameLocator('.demo-frame')
   //  iframe.locator('#datepicker').click();
   //  await iframe.locator('[title="Prev"]').click();
   //   await iframe.locator('[text="15"]').click();

   //select future date


   const iframe = page.frameLocator('.demo-frame')
   iframe.locator('#datepicker').click();
   await iframe.locator('[title="Next"]').click();
   await iframe.locator('[text="15"]').click();

})