import {test, expect} from "@playwright/test";

test.describe('Tests API - Restful-Booker', () => {
    test('DELETE request Booking', async ({request}) => {
        // Auth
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

        // Create a new booking
        const createResponse = await request.post('/booking', {
            headers: {
                Cookie: `token=${token}`
            },
            data: {
                firstname: 'Chaker',
                lastname: 'Ben Said',
                totalprice: 500,
                depositpaid: true,
                bookingdates: {
                    checkin: '2026-12-07',
                    checkout: '2026-12-07'
                },
                additionalneeds: 'Breakfast'
            }
        });
        expect(createResponse.status()).toBe(200);
        expect(createResponse.ok()).toBeTruthy();
        const created = await createResponse.json();
        const bookingId = created.bookingid;

        // Delete the booking
        const deleteResponse = await request.delete(`/booking/${bookingId}`, {
            headers: {
                Cookie: `token=${token}`
            }
        });
        expect(deleteResponse.status()).toBe(201);
        expect(deleteResponse.ok()).toBeTruthy();
        const deleted = await deleteResponse.text();
        console.log("Booking was deleted successfully: ", deleted);
    });
});