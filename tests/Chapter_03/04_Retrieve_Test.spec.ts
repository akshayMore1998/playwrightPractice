import {test} from '@playwright/test';

test('Test 1 ',{tag:['@smoke']},async({page})=>{


    await page.goto('https://jqueryui.com/datepicker/')

   const iframe= page.frameLocator('.demo-frame')

   iframe.locator('#datepickerr').fill('10/15/2024');
})

test('Test 2 ',{tag:['@smoke','@regression']},async({page})=>{

})

test('Test 3 ',{tag:['@regression']},async({page})=>{

})

