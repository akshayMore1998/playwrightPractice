import { test, expect } from '@playwright/test';


test.beforeAll(async()=>{
    console.log("----This is before all test cases")
})

test.afterAll(async()=>{
    console.log("----This is after all test cases")
})

test('test 1', async ({ page }) => {

  console.log('test 1 executed');

})





test('test 2', async ({ page }) => {

   console.log('test 2 executed');

})

test.beforeEach(async()=>{
    console.log("----This is before each test cases")
})

test.afterEach(async()=>{
    console.log("----This is after each test cases")
})          