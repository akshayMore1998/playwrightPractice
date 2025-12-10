import {test,expect} from '@playwright/test'
import * as path from 'path';
const XLSX = require('xlsx');
const filePath=path.join(__dirname,'../../test-data/qa/testdata.xlsx');

interface TestRecord {
    Skill1: string;
    [key: string]: string;
} // Close TestRecord interface

interface Record {
    Skill1: string;
    [key: string]: string;
}

async function readExcelFile(filePath: string, sheetName: string): Promise<Record[]> {
    const workbook = XLSX.readFile(filePath);
    const worksheet = workbook.Sheets[sheetName];
    const records: Record[] = XLSX.utils.sheet_to_json(worksheet);
    return records;
}

readExcelFile(filePath, 'Sheet1').then((records: Record[]) => {
    records.forEach((record: Record, index: number) => {
        test(`Data Driven Testing Using Excel file in playwright ${record.Skill1} [${index}]`, async ({ page }) => {          
            await page.goto('https://www.google.com/');
            //search with keywords
            await page.getByLabel('Search', { exact: true }).fill(`${record.Skill1}`);
            await page.keyboard.press('Enter');
        });
    });
});
// This function is redundant and has been removed.

