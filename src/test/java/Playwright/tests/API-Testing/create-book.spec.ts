import {test, expect, request} from "@playwright/test";

test.describe('Tests API - Restful-Booker', () => {
    test('POST request Create New Booking', async ({request}) => {
        const requestData = {
            firstname: 'Jim',
            lastname: 'Brown',
            totalprice: 111,
            depositpaid: true,
            bookingdates: {
                checkin: '2025-01-01',
                checkout: '2025-02-01'
            },
            additionalneeds: 'Breakfast'
        };

        const response = await request.post('/booking', {data: requestData});
        const body = await response.json();
        console.log(body);
        expect(response.status()).toBe(200);
        expect(response.ok()).toBeTruthy();
        expect(body.booking.firstname).toBe('Jim');
        expect(body.booking.lastname).toBe('Brown');
        expect(body.booking.totalprice).toBe(111);
        expect(body.booking.additionalneeds).toBe('Breakfast')
    });
});