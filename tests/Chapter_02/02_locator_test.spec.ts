import {test,expect} from '@playwright/test';

test('codegen test case', async ({ page }) => {         
    // await page.goto('https://github.com/BakkappaN');


    //get by role

    // await page.getByRole('link',{name:'Sign in'}).click();

    // await page.getByRole('button',{name:'Show more activity'}).click();
    //get by label

    // await page.getByLabel('Homepage',{exact:true}).first().click();


    //get by altText
    // await page.getByAltText("View BakkappaN's full-sized avatar").click();

    //get by id 
    // await page.getByTestId('repositories').first().click();

    //get by text 

    // await page.getByText('Sign up').click();

    //getbytext holder //get by css selector // get by plac holder

    await page.goto('https://www.youtube.com/@testerstalk')
    // await page.getByPlaceholder('Search').fill('Playwright by Tester Talk');
    await page.locator("//input[@placeholder='Search']").fill('Playwright by Tester Talk');

    await page.close();


}   ); 