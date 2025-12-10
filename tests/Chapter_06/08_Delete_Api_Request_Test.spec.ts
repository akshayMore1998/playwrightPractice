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




test('Create Delete Api Request  ', async ({ request }) => {

    //read json file
    const filepath = path.join(__dirname, '../../test-data/api_request/Dynamic_Post_Api_Request.json');
    const jsonTemplate = fs.readFileSync(filepath, 'utf-8');

    const firstName = faker.person.firstName();
    const lastName = faker.person.lastName();
    const totalPrice = faker.number.int({ min: 1000, max: 2000 });

    const postApiRequest = await getPOSTAPIRequestBody(firstName, lastName, totalPrice,
        true, "BreakFast", "28/01/2025", "28/02/2025");




    //create post api request
    const postApiResponse = await request.post(`booking`, { data: postApiRequest })

    //print json api response
    const jsonPostApiResponse = await postApiResponse.json();
    console.log(`Post Api Response :- ${JSON.stringify(jsonPostApiResponse)}`)
    expect(postApiResponse.status()).toBe(200);

    //validating api response
    expect(postApiResponse.statusText()).toBe('OK');
    expect(postApiResponse.headers()['content-type']).toBe('application/json; charset=utf-8');

    //validate property name and key name 
    expect(jsonPostApiResponse).toHaveProperty('bookingid');
    expect(jsonPostApiResponse).toHaveProperty('booking.firstname', firstName);
    expect(jsonPostApiResponse).toHaveProperty('booking.lastname', lastName);

    // expect(jsonPostApiResponse.bookingid.bookingdates).toHaveProperty('checkin','"2018-01-01');
    // expect(jsonPostApiResponse.bookingid.bookingdates).toHaveProperty('checkout','"2019-01-01');

    // expect(jsonPostApiResponse.booking.bookingdates).toHaveProperty('checkin', '28/01/2025');
    // expect(jsonPostApiResponse.booking.bookingdates).toHaveProperty('checkout', '28/02/2025');





    //validate api response body 

    expect(jsonPostApiResponse.bookingid).toBeGreaterThan(0);
    expect(jsonPostApiResponse.booking.firstname).toBe(firstName);
    expect(jsonPostApiResponse.booking.lastname).toBe(lastName);
    expect(jsonPostApiResponse.booking.totalprice).toBe(totalPrice);
    expect(jsonPostApiResponse.booking.depositpaid).toBe(true);

    // expect(jsonPostApiResponse.booking.bookingdates.checkin).toBe('28/01/2025');
    // expect(jsonPostApiResponse.booking.bookingdates.checkout).toBe('28/02/2025');



    //get api request using query params 
    const bookingid = jsonPostApiResponse.bookingid;
    console.log(`Booking Id :- ${bookingid}`)

    const getApiResponse = await request.get(`booking/`, {
        params: {
            firstname: firstName,
            lastname: lastName
        }
    });

    //validate status code ,status text 

    expect(getApiResponse.status()).toBe(200);
    expect(getApiResponse.statusText()).toBe('OK');
    expect(getApiResponse.headers()['content-type']).toBe('application/json; charset=utf-8');

    const getApiJsonResonse = await getApiResponse.json();
    console.log(`Get Api Response :- ${JSON.stringify(getApiJsonResonse)}`)




    //generate toke 
    //print token json body to pass
    console.log(`Token Api Request Body :- ${JSON.stringify(tokenApiRequest)}`)


    const tokenApiResposne = await request.post('/auth', {
        data: tokenApiRequest
    });
    expect(tokenApiResposne.status()).toBe(200);
    const tokenApiJsonResponse = await tokenApiResposne.json();
    const token = tokenApiJsonResponse.token;
    expect(tokenApiResposne.statusText()).toBe('OK');
    console.log(`Token :- ${token}`);


    // create patch api request//

    const patchApiResponse = await request.patch(`booking/${bookingid}`, {
        data: patchApiRequest,
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'Cookie': `token=${token}`
        }
    });
    const patchApiJSONResoponse = await patchApiResponse.json();
    console.log(`Patch Api Response :- ${JSON.stringify(patchApiJSONResoponse)}`)


    expect(patchApiResponse.status()).toBe(200);
    expect(patchApiResponse.statusText()).toBe('OK');
    expect(patchApiResponse.headers()['content-type']).toBe('application/json; charset=utf-8');


    //delete api request



    // create patch api request//

    const deleteApiResponse = await request.delete(`booking/${bookingid}`, {
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'Cookie': `token=${token}`
        }
    });

    console.log(`Delete Api Response Status :- ${deleteApiResponse.body()}`)

    expect(deleteApiResponse.status()).toBe(201);
    expect(deleteApiResponse.statusText()).toBe('Created');
    expect(deleteApiResponse.headers()['content-type']).toBe('text/plain; charset=utf-8');

})