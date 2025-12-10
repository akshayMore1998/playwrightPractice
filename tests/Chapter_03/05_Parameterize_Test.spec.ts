import { test } from '@playwright/test'

const searchKeywords = ['Playwright by testersTalk', 'Cypress by testersTalk', 'API Testing by testersTalk']

for (const searchKeyword of searchKeywords) {

    test(`Parameterized test in playwright - ${searchKeyword}`, async ({ page }) => {

        await page.goto('https://www.youtube.com/')

        await page.getByLabel('Search', {exact:true}).fill(searchKeyword);
        await page.getByLabel('Search',{exact:true}).press('Enter');

        //click on playlist 

        await page.getByRole('link',{name:searchKeyword}).first().click();
    })
}
