import {test, expect, request} from "@playwright/test";
import expectedBooks from "./booksSlice.json";

test.describe('Tests API - Restful-Booker', () => {
    test('GET Request : used to get all the booking details', async ({request}) => {
        // 1. Envoyer GET https://restful-booker.herokuapp.com/booking avec la fixture request (sans navigateur).
        const response = await request.get('/booking');
        const body = await response.json();

        // 2. Vérifier le status HTTP 200
        expect(response.status()).toBe(200);
        expect(response.ok()).toBeTruthy();

        // 3. Afficher les informations body du la response
        console.log(body.slice(0, 5));

        // 4. Vérifier les champs de body json
        expect(body[0]).toHaveProperty('bookingid');
        expect(typeof body[0].bookingid).toBe('number');

        // 5. Vérifier que la response qui correspond avec les informations attendus
        expect(body.slice(0, 5)).toEqual(expectedBooks);
    });
});