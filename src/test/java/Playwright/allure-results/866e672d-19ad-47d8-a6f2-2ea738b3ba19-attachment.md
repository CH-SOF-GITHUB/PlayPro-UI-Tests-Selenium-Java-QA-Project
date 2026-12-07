# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: API-Testing\create-book.spec.ts >> Tests API - Restful-Booker >> POST request Create New Booking
- Location: tests\API-Testing\create-book.spec.ts:4:5

# Error details

```
Error: apiRequestContext.post: write EPROTO B4460000:error:0A000458:SSL routines:ssl3_read_bytes:tlsv1 unrecognized name:openssl\ssl\record\rec_layer_s3.c:918:SSL alert number 112

Call log:
  - → POST https://herokuapp.com/booking
    - user-agent: Playwright/1.65.2 (x64; windows 10.0) node/26.14
    - accept: application/json
    - accept-encoding: gzip,deflate,br
    - Content-Type: application/json
    - content-length: 168

```

# Test source

```ts
  1  | import {test, expect, request} from "@playwright/test";
  2  | 
  3  | test.describe('Tests API - Restful-Booker', () => {
  4  |     test('POST request Create New Booking', async ({request}) => {
  5  |         const requestData = {
  6  |             firstname: 'Jim',
  7  |             lastname: 'Brown',
  8  |             totalprice: 111,
  9  |             depositpaid: true,
  10 |             bookingdates: {
  11 |                 checkin: '2025-01-01',
  12 |                 checkout: '2025-02-01'
  13 |             },
  14 |             additionalneeds: 'Breakfast'
  15 |         };
  16 | 
> 17 |         const response = await request.post('/booking', {data: requestData});
     |                                        ^ Error: apiRequestContext.post: write EPROTO B4460000:error:0A000458:SSL routines:ssl3_read_bytes:tlsv1 unrecognized name:openssl\ssl\record\rec_layer_s3.c:918:SSL alert number 112
  18 |         const body = await response.json();
  19 |         console.log(body);
  20 |         expect(response.status()).toBe(200);
  21 |         expect(response.ok()).toBeTruthy();
  22 |         expect(body.booking.firstname).toBe('Jim');
  23 |         expect(body.booking.lastname).toBe('Brown');
  24 |         expect(body.booking.totalprice).toBe(111);
  25 |         expect(body.booking.additionalneeds).toBe('Breakfast')
  26 |     });
  27 | });
```