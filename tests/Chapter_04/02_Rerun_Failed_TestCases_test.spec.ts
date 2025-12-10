import {test,expect} from '@playwright/test'

test('Test 1 ',{tag:['@smoke']},async({page})=>{


    await page.goto('https://jqueryui.com/datepicker/')

   const iframe= page.frameLocator('.demo-frame')

   iframe.locator('#datepicker').fill('10/15/2024');
})


test('Test 2 ',{tag:['@smoke']},async({page})=>{

    await expect(true).toBe(true);


})
test('Test 3 ',{tag:['@smoke']},async({page})=>{

await expect(true).toBe(true);
})