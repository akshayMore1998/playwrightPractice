import {test,expect} from '@playwright/test';


test('screenshot test',async({page})=>{

    await page.goto('https://www.youtube.com/@testerstalk');


    //element ss

    await page.locator("//div[@id='wrapper']").screenshot({path:'./screenshots/element_01.png'})

    //page ss

    await page.screenshot({path:'./screenshots/page_01.png'})

    //full page ss

    await page.screenshot({path:'./screenshots/full_page_01.png',fullPage:true})


    await page.close()
})