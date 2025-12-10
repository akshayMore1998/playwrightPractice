import {test as base} from '@playwright/test';
import { HomePage } from '../pages/pages/HomePage';
import { ResultPage } from '../pages/pages/ResultPage';
import { PlaylistPage } from '../pages/pages/PlaylistPage';

import { loadTestData } from '../utils/JsonHelper';
import  { TestData } from '../interface/Module1TestData.Interface';

export const test=base.extend<{ 
   saveLogs:void;
   homePage:HomePage;
   resultPage:ResultPage;
   playlistPage:PlaylistPage;
    testData: TestData;
}>({
   saveLogs:[async({page},use)=>{
     console.log('Globale Before is  running....' )
        await use();
        console.log('Globale After is running....' )
     },
     {auto:true}],
      homePage: async ({ page }, use) => {
        const homePage = new HomePage(page);
        await use(homePage);
    },
    resultPage: async ({ page }, use) => {
        const resultPage = new ResultPage(page);
        await use(resultPage);
    },
    playlistPage: async ({ page }, use) => {
        const playlistPage = new PlaylistPage(page);
        await use(playlistPage);
    },
    testData: async ({ }, use) => {
        const data = await loadTestData();
        await use(data);
    }
});

export const expect=test.expect;