// spec: specs/api-testing.md
import {expect, test} from '@playwright/test';

test.describe('Tests API — JSONPlaceholder', () => {
    test('API-01 : récupération du billet 1 par identifiant', async ({request}) => {
        // 1. Envoyer GET https://jsonplaceholder.typicode.com/posts/1 avec la fixture request (sans navigateur).
        const response = await request.get('https://jsonplaceholder.typicode.com/posts/1');

        // 2. Vérifier le statut HTTP 200.
        expect(response.status()).toBe(200);

        // 3. Vérifier l'en-tête content-type contenant application/json.
        expect(response.headers()['content-type']).toContain('application/json');

        // 4. Lire le corps JSON et vérifier id = 1, userId = 1, ainsi qu'un title et un body non vides.
        const post = await response.json();
        expect(post).toMatchObject({id: 1, userId: 1});
        expect(post.title).toEqual("sunt aut facere repellat provident occaecati excepturi optio reprehenderit");
        expect(post.title.length).toBeGreaterThan(0);
        expect(post.body).toEqual("quia et suscipit\nsuscipit recusandae consequuntur expedita et cum\nreprehenderit molestiae ut ut quas totam\nnostrum rerum est autem sunt rem eveniet architecto");
        expect(post.body.length).toBeGreaterThan(0);
    });
});
