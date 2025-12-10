// import {test,expect} from '@playwright/test'    
import {test} from '../../src/fixture/TestFixture';

test('Page Object Model Design Pattern in Playwright',async({page})=>{


    console.log('test execution started.......')

    await page.setViewportSize(
        {width:1920,height:1080}
    )

    //Import Page classes
    const {HomePage}=require('../../src/utils/pages/HomePage');
   

    //Create object for Page classes
    const homePage=new HomePage (page);
    await homePage.goToURL();
    await homePage.searchWithKeyword(`${process.env.SEARCH_KEYWORD}`);


    console.log('test execution ended.......')
});