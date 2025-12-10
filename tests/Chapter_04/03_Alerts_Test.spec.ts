import { test, expect } from '@playwright/test'

test('Handlins ALert Pop ups in Playwright', async ({ page }) => {


    await page.goto('https://www.selenium.dev/documentation/webdriver/interactions/alerts/')

    page.once('dialog', dialog => {
        dialog.accept();
        console.log(`Alert message is ${dialog.message()}`)
          console.log(`Alert dialog type is :- ${dialog.type()}`)
        // dialog.dismiss();
    })

    // await page.getByRole('link',{name:'See an example alert'}).click({timeout:1000});
    await page.getByText('See an example alert', { exact: true }).click()
})



test('Handlins  Pop ups in Playwright', async ({ page }) => {


    await page.goto('https://www.selenium.dev/documentation/webdriver/interactions/alerts/')

    page.once('dialog', dialog => {
        dialog.accept();
        console.log(`Alert message is :- ${dialog.message()}`)
          console.log(`Alert dialog type is :- ${dialog.type()}`)
        // dialog.dismiss();
    })

    // await page.getByRole('link',{name:'See an example alert'}).click({timeout:1000});
    await page.getByText('See a sample confirm', { exact: true }).click()
})







test('Handling prompt  Pop ups in Playwright', async ({ page }) => {


    await page.goto('https://www.selenium.dev/documentation/webdriver/interactions/alerts/')

    page.once('dialog',async(dialog) => {
        // dialog.accept();
        console.log(`Alert message is :- ${dialog.message()}`)
        console.log(`Alert dialog type is :- ${dialog.type()}`)

        await dialog.accept('Playwright')
        // dialog.dismiss();
    })

    // await page.getByRole('link',{name:'See an example alert'}).click({timeout:1000});
    await page.getByText('See a sample prompt', { exact: true }).click()
})