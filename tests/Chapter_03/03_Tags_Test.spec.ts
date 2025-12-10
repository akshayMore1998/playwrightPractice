import {test} from '@playwright/test';

test('Test 1 ',{tag:['@smoke']},async({page})=>{

})

test('Test 2 ',{tag:['@smoke','@regression']},async({page})=>{

})

test('Test 3 ',{tag:['@regression']},async({page})=>{

})