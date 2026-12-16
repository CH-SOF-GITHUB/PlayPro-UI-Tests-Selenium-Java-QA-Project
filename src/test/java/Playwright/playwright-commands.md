WebSite of test: https://sqatools.in/automation-practice-page/
https://www.testmuai.com/support/docs/playwright-testing/#run-your-first-test

1. Check Playwright Version
   Run the Playwright CLI version command: `npx playwright --version`
   Run also: `npx playwright install chromium`
2. Run all Tests: `npx playwright test --headed`
3. Run specific playwright Test: `npx playwright test tests/SwagLabs/Cart-Persistence/SL-12.spec.ts --project="Google Chrome" --headed`
4. Run specific playwright TypeScript test by Description and by browser: 
   `npx playwright test tests/SwagLabs/Cart-Persistence/SL-12.spec.ts -g 'TC01' --project="Google Chrome" --headed`
5. Run specific playwright Tests by folder of Tests: 
   `npx playwright test tests/ParameterizedTests --project="Google Chrome" --headed`
6. Désactiver le mode headless (pour voir si Firefox s'ouvre)
      Par défaut, Playwright lance Firefox en arrière-plan (headless). 
      Essayez de le lancer en mode visible (headed) pour voir si le navigateur s'ouvre ou si un message d'erreur s'affiche :
      Dans votre fichier de configuration (playwright.config.ts) ou dans votre test, forcez le lancement en mode non-headless.
7. Run exactement and directly one of tests in the spec file:
   Méthode 1 : Utiliser le nom du test dans le terminalVous pouvez utiliser l'option -g (grep) pour filtrer 
               et lancer uniquement le test dont le texte correspond :
               Bash: `npx playwright test -g "Connexion avec identifiants valides"`
   Vérification : Le terminal indique qu'un seul test a été exécuté avec succès.
   Méthode 2 : Utiliser le nom du fichier et le numéro de ligne Playwright vous permet de cibler directement le fichier 
               et la ligne exacte du test (le test TC02 commence à la ligne 15) :   
               Bash: `npx playwright test tests/SwagLabs/login.test.ts:15`
8. `--workers=1` indique à Playwright d'exécuter les tests séquentiellement (un seul processus / worker à la fois) 
    plutôt qu'en parallèle sur plusieurs workers simultanés.
Dans votre sortie terminal : Playwright a lancé 3 tests (par exemple sur différents navigateurs ou projets configurés) 
avec un seul worker (Running 3 tests using 1 worker) et les 3 ont réussi (3 passed (34.3s)).
9. (À l'inverse, `--workers=2` ou `--workers=4` permet d'exécuter plusieurs tests en parallèle pour aller plus vite, 
    au prix d'une charge machine plus élevée pendant la mesure).

   For example: Executed in Worker #0:
   - La mention Executed in Worker #0 indique que le test a été exécuté par le premier processus parallèle (ou processus de travail) lancé par Playwright.
   - Pour accélérer les tests, Playwright exécute plusieurs fichiers de test en même temps en créant des processus Node.js,
          indépendants appelés `workers` (numérotés à partir de #0 : Worker #0, Worker #1, Worker #2, etc.).
10. Run a specific API Test: npx playwright test tests/API-Testing/path-book.spec.ts
11. Run a specific Test for LambdaTest Cloud: npx playwright test tests/LambdaTest/lt2.spec.ts --project=LambdaTest-Chrome --project=LambdaTest-Edge

### Getting started with Allure Playwright
1. Install Allure Report: npm install --save-dev allure
2. Install the Allure Playwright integration: npm install --save-dev @playwright/test allure-playwright
3. In the playwright.config.ts file, add Allure Playwright as a reporter.
With custom options
   export default defineConfig({
   // ...
   reporter: [
   ["line"],
   [
   "allure-playwright",
   {
   resultsDir: "allure-results",
   },
   ],
   ],
   });
4. Run tests: npx playwright test
5. Generate a report: Remove-Item -Recurse -Force allure-results
                      npx allure generate allure-results --clean -o allure-report
                      npx allure serve allure-results
6. Run a report: npx allure open allure-report

### Playwright + BDD Cucumber
1. npm install -D playwright-bdd
2. add Playwright/tests/BDD/features
3. add Playwright/tests/BDD/steps
4. npx bddgen
5. npx playwright test --project=bdd
6. configurer playwirght.config.ts pour créer cucumber-report html et json
7. ajouter hooks global dans les spec de step definitions
8. Recompiler les fichiers .feature pour intégrer les nouveaux tags: npx bddgen
9. Exécuter un seul tag (ex: @smoke) : npx playwright test --project=bdd --grep "@zipcode"
10. Exécuter plusieurs tags (OU logique : @smoke OU @negative) : npx playwright test --project=bdd --grep "@smoke|@negative"
11. Exécuter des scénarios qui ont DEUX tags en même temps (ET logique : @smoke ET @positive) : npx playwright test --project=bdd --grep "(?=.*@multipleProducts)(?=.*@remove)"
12. Exclure un tag (ex: tout lancer sauf @negative) : npx playwright test --project=bdd --grep-invert "@negative"

### générer un rapport de résultats de test .xlsx (Excel)
1. npm install -D playwright-excel-reporter
2. Configuration dans playwright.config.ts
3. https://playwright.dev/docs/api/class-reporter: my-awesome-reporter.ts; 
   Now use this reporter with testConfig.reporter. Learn more about using reporters.
