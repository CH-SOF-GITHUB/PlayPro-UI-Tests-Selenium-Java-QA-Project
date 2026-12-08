# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: API-Testing\path-book.spec.ts >> Tests API - Restful-Booker >> 
- Location: tests\API-Testing\path-book.spec.ts:5:5

# Error details

```
TypeError: Cannot read properties of undefined (reading 'firstname')
```

# Test source

```ts
  1  | import {test, expect, request} from "@playwright/test";
  2  | 
  3  | 
  4  | test.describe('Tests API - Restful-Booker', () => {
  5  |     test('', async ({request}) => {
  6  |         // Authentification
  7  |         const authResponse = await request.post('/auth', {
  8  |             data: {
  9  |                 username: 'admin',
  10 |                 password: 'password123'
  11 |             }
  12 |         });
  13 | 
  14 |         expect(authResponse.status()).toBe(200);
  15 |         expect(authResponse.ok()).toBeTruthy();
  16 |         const auth = await authResponse.json();
  17 |         const token = auth.token;
  18 | 
  19 |         // First create a booking to patch
  20 |         const createResponse = await request.post('/booking', {
  21 |             headers: {
  22 |                 Cookie: `token=${token}`
  23 |             },
  24 |             data: {
  25 |                 firstname: 'Jim',
  26 |                 lastname: 'Brown',
  27 |                 totalprice: 111,
  28 |                 depositpaid: true,
  29 |                 bookingdates: {
  30 |                     checkin: '2025-01-01',
  31 |                     checkout: '2025-02-01'
  32 |                 },
  33 |                 additionalneeds: 'Breakfast'
  34 |             }
  35 |         });
  36 |         expect(createResponse.status()).toBe(200);
  37 |         expect(createResponse.ok()).toBeTruthy();
  38 |         const created = await createResponse.json();
  39 |         const bookingId = created.bookingid;
  40 | 
  41 |         // Partial Update the Booking detail
  42 |         const patchData = {firstname: 'Updated Name'};
  43 |         const patchResponse = await request.patch(`/booking/${bookingId}`, {
  44 |             headers: {
  45 |                 Cookie: `token=${token}`
  46 |             },
  47 |             data: patchData
  48 |         });
  49 | 
  50 |         expect(patchResponse.status()).toBe(200);
  51 |         expect(patchResponse.ok()).toBeTruthy();
  52 |         const patched = await patchResponse.json();
> 53 |         expect(patched.booking.firstname).toEqual('Updated Name');
     |                                ^ TypeError: Cannot read properties of undefined (reading 'firstname')
  54 | 
  55 |         console.log("Booking patched: ", patched);
  56 |     });
  57 | });
```