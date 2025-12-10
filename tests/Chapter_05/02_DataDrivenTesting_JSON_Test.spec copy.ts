import {test,expect} from '@playwright/test'
import testData from '../../test-data/qa/testdata.json';

type TestData={
     testDataSet1:{
        Skill1:String,
        Skill2:String
    },
    testDataSet2:{
         Skill1:String,
        Skill2:String
    }

}

const typedTestData=testData as TestData;

for (const datSetName in typedTestData) {
    
    const skill=typedTestData[datSetName as keyof TestData];
    

    test(`Data Driven Testing Using JSON file in playwright  ${skill.Skill1} `,async({page})=>{

   await page.goto('https://www.google.com/')

   //search with keywords
   await page.getByLabel('Search',{exact:true}).fill(`${skill.Skill1}`)
   await page.keyboard.press('Enter');



})
}

