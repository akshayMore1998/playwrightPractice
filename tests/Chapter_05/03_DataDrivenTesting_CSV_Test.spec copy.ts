import {test,expect} from '@playwright/test'

import {parse} from 'csv-parse/sync';
import * as fs from 'fs';
import * as path from 'path';

type TestRecord={
    Skill1:String,
    Skill2:String
}

const records=parse(
    fs.readFileSync(path.join(__dirname,'../../test-data/qa/testdata.csv')),
    {
        columns:true,
        skip_empty_lines:true
    }
) as TestRecord[];

records.forEach((record, index) => {
    const skill1 = record.Skill1 || `Skill1_Undefined_${index}`;
    test(`Data Driven Testing Using CSV file in playwright ${skill1} [${index}]`, async ({ page }) => {
        await page.goto('https://www.google.com/');
        //search with keywords
        await page.getByLabel('Search', { exact: true }).fill(`${skill1}`);
        await page.keyboard.press('Enter');
    });
});


