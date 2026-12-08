import {test, expect, request} from "@playwright/test";


test.describe('Tests API - Restful-Booker', () => {
    test('PATCH Request: Partial update the booking details', async ({request}) => {
        // Authentification
        const authResponse = await request.post('/auth', {
            data: {
                username: 'admin',
                password: 'password123'
            }
        });

        expect(authResponse.status()).toBe(200);
        expect(authResponse.ok()).toBeTruthy();
        const auth = await authResponse.json();
        const token = auth.token;

        // First create a booking to patch
        const createResponse = await request.post('/booking', {
            headers: {
                Cookie: `token=${token}`
            },
            data: {
                firstname: 'Jim',
                lastname: 'Brown',
                totalprice: 111,
                depositpaid: true,
                bookingdates: {
                    checkin: '2025-01-01',
                    checkout: '2025-02-01'
                },
                additionalneeds: 'Breakfast'
            }
        });
        expect(createResponse.status()).toBe(200);
        expect(createResponse.ok()).toBeTruthy();
        const created = await createResponse.json();
        const bookingId = created.bookingid;

        // Partial Update the Booking detail
        const patchData = {firstname: 'Updated Name'};
        const patchResponse = await request.patch(`/booking/${bookingId}`, {
            headers: {
                Cookie: `token=${token}`
            },
            data: patchData
        });

        expect(patchResponse.status()).toBe(200);
        expect(patchResponse.ok()).toBeTruthy();
        const patched = await patchResponse.json();
        expect(patched.firstname).toEqual('Updated Name');
        expect(patched.lastname).toEqual('Brown');

        console.log("Booking patched: ", patched);
    });
});