import {test,expect} from '@playwright/test'

test('Get Text And Get Attribute Value in Playwright Test',async({page})=>{

    await page.goto('https://github.com/BakkappaN')


    // const name=await page.locator('[itemprop="name"]').textContent();
    const name=await page.locator('[itemprop="name"]').innerText();


    const fName=name?.trim();

    console.log(`name is ${fName}`)

    expect (fName).toBe('Testers Talk')

    const attributeValue=await page.getByTestId('repositories').first().getAttribute('data-selected-links')

     console.log(`attribute value is ${attributeValue}`)
})