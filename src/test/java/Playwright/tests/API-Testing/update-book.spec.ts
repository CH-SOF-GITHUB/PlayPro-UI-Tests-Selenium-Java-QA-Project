import {test, expect, request} from "@playwright/test";

test.describe('Tests API - Restful-Booker', () => {
    test('Put Request: Update the booking details', async ({request}) => {
        // Generate the token
        const authResponse = await request.post('/auth', {
            data: {
                username: 'admin',
                password: 'password123'
            }
        });

        const authBody = await authResponse.json();

        expect(authResponse.status()).toBe(200);
        expect(authResponse.ok()).toBeTruthy();

        const token = authBody.token;

        // First create a booking to update
        const createResponse = await request.post('/booking', {
            data: {
                firstname: 'John',
                lastname: 'Smith',
                totalprice: 120,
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

        // Update the booking
        const updateResponse = await request.put(`/booking/${bookingId}`, {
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

        expect(updateResponse.status()).toBe(200);
        expect(updateResponse.ok()).toBeTruthy();
        const updated = await updateResponse.json();
        expect(updated.firstname).toBe('Chaker');
        expect(updated.lastname).toBe('Ben Said');
        expect(updated.totalprice).toBe(500);
        expect(updated.additionalneeds).toBe('Breakfast');

        // Afficher booking updated response
        console.log("Booking updated: ", updated);
    });
});