# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: ParameterizedTests\parameterize_invalid_login.spec.js >> Connexion invalide paramétrée >> Connexion invalide -> (Mot de passe incorrect - standard_user) : 2 avec (standard_user)
- Location: tests\ParameterizedTests\parameterize_invalid_login.spec.js:117:9

# Error details

```
Error: expect(locator).toHaveText(expected) failed

Locator:  locator('[data-test="error-button"]')
Expected: "Epic sadface: Username and password do not match any user in this service"
Received: ""
Timeout:  5000ms

Call log:
  - Expect "toHaveText" locator('[data-test="error-button"]') with timeout 5000ms
  - waiting for locator('[data-test="error-button"]')
    13 × locator resolved to <button type="button" class="error-button" data-test="error-button" aria-label="Dismiss error">…</button>
       - unexpected value ""

```

```yaml
- button "Dismiss error"
```

# Test source

```ts
  25  |         password: 'wrong_pass',
  26  |         errorMsg: 'Epic sadface: Username and password do not match any user in this service'
  27  |     },
  28  |     {
  29  |         scenario: 'Mot de passe incorrect - visual_user',
  30  |         username: 'visual_user',
  31  |         password: 'wrong_pass',
  32  |         errorMsg: 'Epic sadface: Username and password do not match any user in this service'
  33  |     },
  34  |     {
  35  |         scenario: 'Utilisateur inexistant',
  36  |         username: 'unknown_user',
  37  |         password: 'secret_sauce',
  38  |         errorMsg: 'Epic sadface: Username and password do not match any user in this service'
  39  |     },
  40  |     {
  41  |         scenario: 'Utilisateur et mot de passe inexistants',
  42  |         username: 'unknown_user',
  43  |         password: 'wrong_pass',
  44  |         errorMsg: 'Epic sadface: Username and password do not match any user in this service'
  45  |     },
  46  |     {scenario: 'Les deux champs vides', username: '', password: '', errorMsg: 'Epic sadface: Username is required'},
  47  |     {
  48  |         scenario: 'Username vide, password renseigné',
  49  |         username: '',
  50  |         password: 'secret_sauce',
  51  |         errorMsg: 'Epic sadface: Username is required'
  52  |     },
  53  |     {
  54  |         scenario: 'Password vide - standard_user',
  55  |         username: 'standard_user',
  56  |         password: '',
  57  |         errorMsg: 'Epic sadface: Password is required'
  58  |     },
  59  |     {
  60  |         scenario: 'Password vide - locked_out_user',
  61  |         username: 'locked_out_user',
  62  |         password: '',
  63  |         errorMsg: 'Epic sadface: Password is required'
  64  |     },
  65  |     {
  66  |         scenario: 'Casse username - première lettre majuscule',
  67  |         username: 'Standard_user',
  68  |         password: 'secret_sauce',
  69  |         errorMsg: 'Epic sadface: Username and password do not match any user in this service'
  70  |     },
  71  |     {
  72  |         scenario: 'Casse username - tout en majuscules',
  73  |         username: 'STANDARD_USER',
  74  |         password: 'secret_sauce',
  75  |         errorMsg: 'Epic sadface: Username and password do not match any user in this service'
  76  |     },
  77  |     {
  78  |         scenario: 'Casse password - Secret_Sauce',
  79  |         username: 'standard_user',
  80  |         password: 'Secret_Sauce',
  81  |         errorMsg: 'Epic sadface: Username and password do not match any user in this service'
  82  |     },
  83  |     {
  84  |         scenario: 'Casse password - SECRET_SAUCE',
  85  |         username: 'standard_user',
  86  |         password: 'SECRET_SAUCE',
  87  |         errorMsg: 'Epic sadface: Username and password do not match any user in this service'
  88  |     },
  89  |     {
  90  |         scenario: 'Espace avant le username',
  91  |         username: ' standard_user',
  92  |         password: 'secret_sauce',
  93  |         errorMsg: 'Epic sadface: Username and password do not match any user in this service'
  94  |     },
  95  |     {
  96  |         scenario: 'Espace après le username',
  97  |         username: 'standard_user ',
  98  |         password: 'secret_sauce',
  99  |         errorMsg: 'Epic sadface: Username and password do not match any user in this service'
  100 |     },
  101 |     {
  102 |         scenario: 'Espace dans le password',
  103 |         username: 'standard_user',
  104 |         password: ' secret_sauce ',
  105 |         errorMsg: 'Epic sadface: Username and password do not match any user in this service'
  106 |     },
  107 |     {
  108 |         scenario: 'Username composé uniquement d`espaces',
  109 |         username: '    ',
  110 |         password: 'secret_sauce',
  111 |         errorMsg: 'Epic sadface: Username and password do not match any user in this service'
  112 |     }
  113 | ]
  114 | 
  115 | test.describe("Connexion invalide paramétrée", () => {
  116 |     INVALID_LOGINS.forEach(({scenario, username, password, errorMsg}, index) => {
  117 |         test(`Connexion invalide -> (${scenario}) : ${index + 1} avec (${username})`, async ({page}) => {
  118 |             await page.goto('/');
  119 | 
  120 |             await page.fill('#user-name', username);
  121 |             await page.fill('#password', password);
  122 |             await page.getByRole('button', {name: 'Login'}).click();
  123 | 
  124 |             await expect(page.locator('[data-test="error"]')).toBeVisible();
> 125 |             await expect(page.locator('[data-test="error-button"]')).toHaveText(errorMsg);
      |                                                                      ^ Error: expect(locator).toHaveText(expected) failed
  126 |         });
  127 |     });
  128 | });
  129 | 
```