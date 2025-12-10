import {test,expect} from '@playwright/test'

import {formatAPIRequest } from '../../src/utils/ApiHelper';
import path from 'path';
import fs from 'fs';
import {faker} from '@faker-js/faker';

test.use({
    baseURL: process.env.BASE_API_URL
})

test('Update post api request by using dynamic request body ',async({request})=>{

    //read json file
   const filepath= path.join(__dirname, '../../test-data/api_request/Dynamic_Post_Api_Request.json');
    const jsonTemplate=fs.readFileSync(filepath,'utf-8');

    const values=[
        'Poonam',
        'More',
        1000,
    ]

    //update post api request 
    const postApiRequest=await formatAPIRequest(jsonTemplate,values)



    //create post api request
   const postApiResponse= await request.post(`booking`,{data:JSON.parse(postApiRequest)})

   //print json api response
   const jsonPostApiResponse=await postApiResponse.json();
   console.log(`Post Api Response :- ${JSON.stringify(jsonPostApiResponse)}`)
   expect(postApiResponse.status()).toBe(200);

   //validating api response
   expect(postApiResponse.statusText()).toBe('OK');
   expect(postApiResponse.headers()['content-type']).toBe('application/json; charset=utf-8');

   //validate property name and key name 
   expect(jsonPostApiResponse).toHaveProperty('bookingid');
    expect(jsonPostApiResponse).toHaveProperty('booking.firstname','Poonam');
    expect(jsonPostApiResponse).toHaveProperty('booking.lastname','More');
    
    // expect(jsonPostApiResponse.bookingid.bookingdates).toHaveProperty('checkin','"2018-01-01');
    // expect(jsonPostApiResponse.bookingid.bookingdates).toHaveProperty('checkout','"2019-01-01');

    expect(jsonPostApiResponse.booking.bookingdates).toHaveProperty('checkin', '2018-01-01');
    expect(jsonPostApiResponse.booking.bookingdates).toHaveProperty('checkout', '2019-01-01');





    //validate api response body 

    expect(jsonPostApiResponse.bookingid).toBeGreaterThan(0);
    expect(jsonPostApiResponse.booking.firstname).toBe('Poonam');
    expect(jsonPostApiResponse.booking.lastname).toBe('More');
    expect(jsonPostApiResponse.booking.totalprice).toBe(1000);
    expect(jsonPostApiResponse.booking.depositpaid).toBe(true);

    expect(jsonPostApiResponse.booking.bookingdates.checkin).toBe('2018-01-01');
    expect(jsonPostApiResponse.booking.bookingdates.checkout).toBe('2019-01-01');
})


test('Update post api request by using dynamic request body and faker ',async({request})=>{

    //read json file
   const filepath= path.join(__dirname, '../../test-data/api_request/Dynamic_Post_Api_Request.json');
    const jsonTemplate=fs.readFileSync(filepath,'utf-8');

    const firstName=faker.person.firstName();
    const lastName=faker.person.lastName();
    const totalPrice=faker.number.int({min:1000,max:2000});

    const values=[
        firstName,
        lastName,
        totalPrice,
    ]

    //update post api request 
    const postApiRequest=await formatAPIRequest(jsonTemplate,values)



    //create post api request
   const postApiResponse= await request.post(`booking`,{data:JSON.parse(postApiRequest)})

   //print json api response
   const jsonPostApiResponse=await postApiResponse.json();
   console.log(`Post Api Response :- ${JSON.stringify(jsonPostApiResponse)}`)
   expect(postApiResponse.status()).toBe(200);

   //validating api response
   expect(postApiResponse.statusText()).toBe('OK');
   expect(postApiResponse.headers()['content-type']).toBe('application/json; charset=utf-8');

   //validate property name and key name 
   expect(jsonPostApiResponse).toHaveProperty('bookingid');
    expect(jsonPostApiResponse).toHaveProperty('booking.firstname',firstName);
    expect(jsonPostApiResponse).toHaveProperty('booking.lastname',lastName);
    
    // expect(jsonPostApiResponse.bookingid.bookingdates).toHaveProperty('checkin','"2018-01-01');
    // expect(jsonPostApiResponse.bookingid.bookingdates).toHaveProperty('checkout','"2019-01-01');

    expect(jsonPostApiResponse.booking.bookingdates).toHaveProperty('checkin', '2018-01-01');
    expect(jsonPostApiResponse.booking.bookingdates).toHaveProperty('checkout', '2019-01-01');





    //validate api response body 

    expect(jsonPostApiResponse.bookingid).toBeGreaterThan(0);
    expect(jsonPostApiResponse.booking.firstname).toBe(firstName);
    expect(jsonPostApiResponse.booking.lastname).toBe(lastName);
    expect(jsonPostApiResponse.booking.totalprice).toBe(totalPrice);
    expect(jsonPostApiResponse.booking.depositpaid).toBe(true);

    expect(jsonPostApiResponse.booking.bookingdates.checkin).toBe('2018-01-01');
    expect(jsonPostApiResponse.booking.bookingdates.checkout).toBe('2019-01-01');
})