import {test,expect} from '@playwright/test'    

test('Page Object Model Design Pattern in Playwright',async({page})=>{


    console.log('test execution started.......')

    await page.setViewportSize(
        {width:1920,height:1080}
    )

    //Import Page classes
    const {HomePage}=require('../../src/utils/pages/HomePage');
    const {ResultPage}=require('../../src/utils/pages/ResultPage');
    const {PlaylistPage}=require('../../src/utils/pages/PlaylistPage');     

    //Create object for Page classes
    const homePage=new HomePage (page);
    await homePage.goToURL();
    await homePage.searchWithKeyword(`${process.env.SEARCH_KEYWORD}`);


    const resultPage=new ResultPage (page);
    await resultPage.clickOnPlaylist(`${process.env.SEARCH_KEYWORD}`);


    const playlistPage=new PlaylistPage (page); 
    await playlistPage.validatePageTitle(`${process.env.SEARCH_KEYWORD} ✅ - YouTube`);
    //Test Data



});