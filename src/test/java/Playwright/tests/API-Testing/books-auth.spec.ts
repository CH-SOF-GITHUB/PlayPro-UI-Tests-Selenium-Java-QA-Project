import {test, expect, request} from "@playwright/test";

test.describe('Tests API - Restful-Booker', () => {
    test('Authentification - Restful-Booker', async ({request}) => {
        const response = await request.post('/auth', {
            data: {
                username: 'admin',
                password: 'password123'
            }
        });

        const body = await response.json();

        expect(response.status()).toBe(200);
        expect(response.ok()).toBeTruthy();

        console.log(body);
    });

    test('Get Auth token- Restful-Booker', async ({request}) => {
        const response = await request.post('/auth', {
            data: {
                username: 'admin',
                password: 'password123'
            }
        });

        const body = await response.json();

        expect(response.status()).toBe(200);
        expect(response.ok()).toBeTruthy();

        const token = body.token;
        console.log("Auth token is : ", token);
    });
});