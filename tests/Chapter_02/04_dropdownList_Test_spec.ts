import {test,expect} from '@playwright/test';

test('Handling drp down list from playwright',async({page})=>{


    await page.goto('https://www.facebook.com/')

    await page.getByRole('button',{name:'Create new account'}).click();

    await page.getByLabel('Month').selectOption('6');


    //select drop down using value 

    //select drop down using visible text 

    //validate all the options 

    await expect(page.locator('#month > option')).toHaveText(['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'])