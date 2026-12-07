# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: API-Testing\books-get.spec.ts >> Tests API - Restful-Booker >> GET Request : used to get all the booking details
- Location: tests\API-Testing\books-get.spec.ts:5:5

# Error details

```
Error: expect(received).toEqual(expected) // deep equality

- Expected  - 3
+ Received  + 3

  Array [
    Object {
-     "bookingid": 1,
-   },
-   Object {
      "bookingid": 2,
    },
    Object {
      "bookingid": 3,
    },
    Object {
      "bookingid": 4,
    },
    Object {
      "bookingid": 5,
+   },
+   Object {
+     "bookingid": 6,
    },
  ]
```

# Test source

```ts
  1  | import {test, expect, request} from "@playwright/test";
  2  | import expectedBooks from "./booksSlice.json";
  3  | 
  4  | test.describe('Tests API - Restful-Booker', () => {
  5  |     test('GET Request : used to get all the booking details', async ({request}) => {
  6  |         // 1. Envoyer GET https://restful-booker.herokuapp.com/booking avec la fixture request (sans navigateur).
  7  |         const response = await request.get('https://restful-booker.herokuapp.com/booking');
  8  |         const body = await response.json();
  9  | 
  10 |         // 2. Vérifier le status HTTP 200
  11 |         expect(response.status()).toBe(200);
  12 |         expect(response.ok()).toBeTruthy();
  13 | 
  14 |         // 3. Afficher les informations body du la response
  15 |         console.log(body.slice(0, 5));
  16 | 
  17 |         // 4. Vérifier les champs de body json
  18 |         expect(body[0]).toHaveProperty('bookingid');
  19 |         expect(typeof body[0].bookingid).toBe('number');
  20 | 
  21 |         // 5. Vérifier que la response qui correspond avec les informations attendus
> 22 |         expect(body.slice(0, 5)).toEqual(expectedBooks);
     |                                  ^ Error: expect(received).toEqual(expected) // deep equality
  23 |     });
  24 | });
```