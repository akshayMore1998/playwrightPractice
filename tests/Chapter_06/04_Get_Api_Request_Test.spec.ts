import {test,expect} from '@playwright/test'
import post_api_request from '../../test-data/api_request/POST_API_Request.json'
import { json } from 'stream/consumers'
import { get } from 'http'

test.use({
    baseURL: process.env.BASE_API_URL
})

test('Get APi Request ',async({request})=>{

    //create post api request
   const postApiResponse= await request.post(`booking`,{data:post_api_request})

   //print json api response
   const jsonPostApiResponse=await postApiResponse.json();
   console.log(`Post Api Response :- ${JSON.stringify(jsonPostApiResponse)}`)
   expect(postApiResponse.status()).toBe(200);

   //validating api response
   expect(postApiResponse.statusText()).toBe('OK');
   expect(postApiResponse.headers()['content-type']).toBe('application/json; charset=utf-8');

   //validate property name and key name 
   expect(jsonPostApiResponse).toHaveProperty('bookingid');
    expect(jsonPostApiResponse).toHaveProperty('booking.firstname','Akshay');
    expect(jsonPostApiResponse).toHaveProperty('booking.lastname','More');
    
    // expect(jsonPostApiResponse.bookingid.bookingdates).toHaveProperty('checkin','"2018-01-01');
    // expect(jsonPostApiResponse.bookingid.bookingdates).toHaveProperty('checkout','"2019-01-01');

    expect(jsonPostApiResponse.booking.bookingdates).toHaveProperty('checkin', '2018-01-01');
    expect(jsonPostApiResponse.booking.bookingdates).toHaveProperty('checkout', '2019-01-01');





    //validate api response body 

    expect(jsonPostApiResponse.bookingid).toBeGreaterThan(0);
    expect(jsonPostApiResponse.booking.firstname).toBe('Akshay');
    expect(jsonPostApiResponse.booking.lastname).toBe('More');
    expect(jsonPostApiResponse.booking.totalprice).toBe(1000);
    expect(jsonPostApiResponse.booking.depositpaid).toBe(true);

    expect(jsonPostApiResponse.booking.bookingdates.checkin).toBe('2018-01-01');
    expect(jsonPostApiResponse.booking.bookingdates.checkout).toBe('2019-01-01');


    //get api request
    const bookingid=jsonPostApiResponse.bookingid;
    console.log(`Booking Id :- ${bookingid}`)

    const getApiResponse= await request.get(`booking/${bookingid}`);

    //validate status code ,status text 

    expect(getApiResponse.status()).toBe(200);
    expect(getApiResponse.statusText()).toBe('OK');
    expect(getApiResponse.headers()['content-type']).toBe('application/json; charset=utf-8');

    const getApiJsonResonse=await getApiResponse.json();
    console.log(`Get Api Response :- ${JSON.stringify(getApiJsonResonse)}`)
})