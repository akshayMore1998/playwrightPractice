import { test, expect } from '@playwright/test'

test('iterating elements ', async ({ page }) => {


    await page.goto('https://github.com/BakkappaN')

    const repoLinks = await page.$$('.repo')

    for (const ele of repoLinks) {
        const text = await ele.textContent();
        console.log(`text of repo is :- ${text}`)
    }

    console.log('----------------------')
    for (let i = 0; i < repoLinks.length; i++) {
        const text = await repoLinks[i].textContent();
        console.log(`text of repo is :- ${text}`)
    }
    console.log('----------------------')




      const repoLinks2 = await page.locator('.repo')
      const count=await repoLinks2.count();

      for(let i=0;i<count;i++){
            const text=await repoLinks2.nth(i).textContent();
            console.log(`text contet is ${text}`)
      }
})