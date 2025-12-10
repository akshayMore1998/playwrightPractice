import {test,expect} from '@playwright/test'

test('working with checkbox and radio btn ',async({page})=>{

    await page.goto('https://jqueryui.com/checkboxradio/')

    const iframe=await page.locator('[class="demo-frame"]');

    await iframe.isVisible();
     await expect( iframe.locator('[for="radio-1"]').isVisible())
     await expect( iframe.locator('[for="radio-1"]').isEditable())


    await expect( iframe.locator('[for="radio-1"]')).not.toBeChecked();

    await iframe.locator('[for="radio-1"]').check()

    await expect( iframe.locator('[for="radio-1"]')).toBeChecked();


})