import { test, expect } from '@playwright/test'

import { getPOSTAPIRequestBody } from '../../src/utils/ApiHelper';
import path from 'path';
import fs from 'fs';
import { faker } from '@faker-js/faker';

import tokenApiRequest from '../../test-data/api_request/Token_Api_Request.json'
import putApiRequest from '../../test-data/api_request/Put_Api_Request.json'
import patchApiRequest from '../../test-data/api_request/Patch_Api_Request.json'

test.use({
    baseURL: process.env.BASE_API_URL
})




test('Mock Api Request  ', async ({ page }) => {

    await page.route('*/**/api/v1/fruits', async route => {

        const json = [
            { name: "akshay", id: 1 },
            { name: "poonam", id: 2 },
            { name: "chimane", id: 3 },
            { name: "more", id: 4 },

        ]
        await route.fulfill({ json })
    })

    await page.goto('https://demo.playwright.dev/api-mocking/');

    //validate text

    await expect(page.getByText('akshay')).toBeVisible();
    await expect(page.getByText('poonam')).toBeVisible();
    await expect(page.getByText('chimane')).toBeVisible();
    await expect(page.getByText('more')).toBeVisible();    
})