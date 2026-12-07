# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: API-Testing\posts-get.spec.ts >> Tests API — JSONPlaceholder >> API-01 : récupération du billet 1 par identifiant
- Location: tests\API-Testing\posts-get.spec.ts:5:5

# Error details

```
Error: expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 4

- quia et suscipit\nsuscipit recusandae consequuntur expedita et cum\nreprehenderit molestiae ut ut quas totam\nnostrum rerum est autem sunt rem eveniet architecto
+ quia et suscipit
+ suscipit recusandae consequuntur expedita et cum
+ reprehenderit molestiae ut ut quas totam
+ nostrum rerum est autem sunt rem eveniet architecto
```

# Test source

```ts
  1  | // spec: specs/api-testing.md
  2  | import {expect, test} from '@playwright/test';
  3  | 
  4  | test.describe('Tests API — JSONPlaceholder', () => {
  5  |     test('API-01 : récupération du billet 1 par identifiant', async ({request}) => {
  6  |         // 1. Envoyer GET https://jsonplaceholder.typicode.com/posts/1 avec la fixture request (sans navigateur).
  7  |         const response = await request.get('https://jsonplaceholder.typicode.com/posts/1');
  8  | 
  9  |         // 2. Vérifier le statut HTTP 200.
  10 |         expect(response.status()).toBe(200);
  11 | 
  12 |         // 3. Vérifier l'en-tête content-type contenant application/json.
  13 |         expect(response.headers()['content-type']).toContain('application/json');
  14 | 
  15 |         // 4. Lire le corps JSON et vérifier id = 1, userId = 1, ainsi qu'un title et un body non vides.
  16 |         const post = await response.json();
  17 |         expect(post).toMatchObject({id: 1, userId: 1});
  18 |         expect(post.title).toEqual("sunt aut facere repellat provident occaecati excepturi optio reprehenderit");
  19 |         expect(post.title.length).toBeGreaterThan(0);
> 20 |         expect(post.body).toEqual("quia et suscipit\\nsuscipit recusandae consequuntur expedita et cum\\nreprehenderit molestiae ut ut quas totam\\nnostrum rerum est autem sunt rem eveniet architecto");
     |                           ^ Error: expect(received).toEqual(expected) // deep equality
  21 |         expect(post.body.length).toBeGreaterThan(0);
  22 |     });
  23 | });
  24 | 
```