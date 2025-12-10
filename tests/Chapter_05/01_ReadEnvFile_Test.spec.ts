import {test,expect} from '@playwright/test'

test('Read Env File Config in playwright ',async({page})=>{

    await page.goto(`${process.env.GOOGLE_URL}`)

})