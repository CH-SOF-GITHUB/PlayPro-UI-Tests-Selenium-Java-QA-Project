### Selenium Java is an open source framework for automating web browsers.

                         TYPES DE TESTS QA
                                │
              ┌─────────────────┴─────────────────┐
              ↓                                   ↓
┌──────────────────────────────┐  ┌──────────────────────────────┐
│   TESTS AVEC SELENIUM JAVA   │  │  TESTS NON ADAPTÉS À SELENIUM│
└──────────────────────────────┘  └──────────────────────────────┘
             │                                      │
  ┌──────────┼──────────┐                ┌──────────┼────────────┐
  ↓          ↓          ↓                ↓          ↓            ↓
┌──────┐ ┌──────┐ ┌──────────┐      ┌────────┐ ┌───────────┐ ┌─────────┐
│ACCEP-│ │RÉGRES│ │ SYSTÈME  │      │UNITAIRE│ │PERFORMANCE│ │SÉCURITÉ │
│TATION│ │SION  │ │/INTÉGRA- │      └────────┘ └───────────┘ └─────────┘
└──────┘ └──────┘ │  TION    │          │          │            │
│        │        └──────────┘          ↓          ↓            ↓
↓        ↓               │             JUnit /    JMeter /     OWASP ZAP
Parcours  Non-           ↓             TestNG     Gatling /
utilisateur régression  Tests UI                   k6

selenium_automation_framework:
┌──────────────────────────────┐
│          TEST LAYER          │
│     TestNG / JUnit / Cucumber│
└──────────────────────────────┘
               ↓
┌──────────────────────────────┐
│      PAGE OBJECT LAYER       │
│    LoginPage / HomePage      │
└──────────────────────────────┘
               ↓
┌──────────────────────────────┐
│      UTILITY / CORE LAYER    │
│ BaseTest / DriverFactory     │
│ WaitUtils / ConfigReader     │
└──────────────────────────────┘
              ↓
┌──────────────────────────────┐
│      SELENIUM WEBDRIVER      │
│   WebDriver API /ChromeDriver│
└──────────────────────────────┘
              ↓
┌──────────────────────────────┐
│           BROWSER            │
│         Google Chrome        │
└──────────────────────────────┘
              ↓
┌──────────────────────────────┐
│    APPLICATION UNDER TEST    │
│        Web Application       │
└──────────────────────────────┘

######

                    SELENIUM WEBDRIVER ARCHITECTURE
          (Client Libraries -> W3C Protocol -> WebDriver -> Browsers)
 HTTP     +----------------------------+       +----------------------------+
 RESPONSES|      CLIENT LIBRARIES      |       |        W3C PROTOCOL        |
 |------->|                            |       |                            |
 |        |  Java      Python    JS    |------>|  Standard communication    |
 |        |  PHP       C#        C++   | HTTP  |  protocol for WebDriver    |
 |        |                            | JSON  |                            |
 |        +----------------------------+       +----------------------------+
 |                     |
 |                     | HTTP / JSON
 |                     v
 |        +----------------------------+
 |        |             WEBDRIVER       |
 |        |                             |
 |        |  ChromeDriver               |
 |        |  FirefoxDriver              |
 |        |  EdgeDriver                 |
 |        |  SafariDriver               |
 |        |                             |
 |        |  Translates commands into   |
 |        |  browser-specific actions   |
 |        +-----------------------------+
 |                      |
 |                      | WebDriver Commands
 |                      v
 |         +-----------------------------+
 |         |             BROWSERS        | 
 | HTTP    |                             |
 | REQUESTS|  Google Chrome              |
 |-------->|  Mozilla Firefox            |
           |  Microsoft Edge             |
           |  Safari                     |
           +-----------------------------+





### Cypress is an open-source testing framework based on JavaScript that supports web application testing.
                                         Architecture

               Node.js                                                Browser
       +-----------------------+                             +-------------------------+
       |  Cypress              |      Begin with Proxy       |                         |
       |                       | --------------------------> |  +-------------------+  |
       |                       |                             |  |   Cypress Tests   |  |
       |                       |         Web socket          |  +-------------------+  |
       |                       | <=========================> |            |            |
+---+  |                       |                             |            v            |
| W |  |    +-------------+    |        HTTP Request         |  +-------------------+  |
| e |<===>  |Proxy Server |    | <-------------------------- |  | Application under |  |
| b |  |    +-------------+    |                             |  |       Test        |  |
+---+  |                       |        HTTP Response        |  +-------------------+  |
       |                       | --------------------------> |                         |
       +-----------------------+                             +-------------------------+
                 |
                 v
      +-----------------------+
      |   Operating System    |
      +-----------------------+

Cypress can be used to perform several types of testing:

                +-----------------------------------+
                |   Types of Tests Cypress Can      |
                |             Automate              |
                 +-----------------------------------+
                                      |
       +---------------+--------------+--------------+---------------+
       |               |              |              |               |
       v               v              v              v               v
       +----------+   +-----------+   +-----------+   +----------+   +------------+
       |  End-to- |   | Component |   | Accessi-  |   |   API    |   |     UI     |
       |   End    |   |  Testing  |   |  bility   |   | Testing  |   |  Coverage  |
       +----------+   +-----------+   +-----------+   +----------+   +------------+
             |               |              |              |               |
             v               v              v              v               v
       +----------+   +-----------+   +-----------+   +----------+   +------------+
       | Simulates|   | Tests UI  |   | Verifies  |   | Direct   |   | Identifies |
       | full user|   | blocks in |   | standards |   | backend  |   | untested   |
       | workflows|   | isolation |   | & plugins |   | requests |   | UI paths   |
       | (FE + BE)|   | (React,   |   | (+ Cypress|   | & resp.  |   | (Cypress   |
       |          |   | Vue, etc.)|   |  Cloud)   |   | checks   |   |  Cloud)    |
       +----------+   +-----------+   +-----------+   +----------+   +------------+

Common Cypress Errors and Troubleshooting:

                          +-----------------------------------+
                          | Common Cypress Errors & Fixes     |
                          +-----------------------------------+
                                             |
         +-------------------+---------------+--------------------+--------------------+
         |                        |                               |                   |
         v                        v                               v                   v
         +-------------+   +-------------+                 +-------------+   +-------------+
         | Test File   |   | Support     |                 | Browser     |   | Memory &    |
         | Issues      |   | File Config |                 | Connection  |   | Renderer    |
         +-------------+   +-------------+                 +-------------+   +-------------+
              |                   |                               |                   |
              v                   v                               v                   v
         +-------------+   +-------------+                 +-------------+   +-------------+
         | Put specs in|   | Use         |                 | Update      |   | Lower       |
         | cypress/e2e |   | supportFile |                 | Cypress or  |   | numTestsKept|
         | & check     |   | (instead of |                 | try         |   | InMemory &  |
         | describe/it |   | support-    |                 | --headless= |   | tune VM/GPU |
         | syntax      |   | Folder)     |                 | old / retry |   | / memory    |
         +-------------+   +-------------+                 +-------------+   +-------------+

                     +-------------------+               +-------------------+
                     |                   |               |                   |
                     v                   |               v                   |
              +-------------+            |        +-------------+            |
              | Flakiness & |            |        | Cross-      |            |
              | Timing      |            |        | Origin      |            |
              +-------------+            |        +-------------+            |
                     |                   |               |                   |
                     v                   |               v                   |
              +-------------+            |        +-------------+            |
              | Avoid static|            |        | Stay same-  |            |
              | cy.wait(),  |            |        | domain or   |            |
              | prefer      |            |        | review      |            |
              | .should()   |            |        | chromeWeb-  |            |
              +-------------+            |        | Security    |            |
                                         |        +-------------+            |
                                         +-----------------------------------+


#### PAYSAGE DES 10 FRAMEWORKS D'AUTOMATISATION QA (PAR DOMAINE)

  [ INTERFACES WEB ]              [ MOBILE ]                  [ UNITAIRE / INTÉGRATION / API ]
  +----------------------+        +----------------------+    +----------------------------------+
  | 1. Selenium(WebDriver)        | 4. Appium            |    | 5. JUnit / TestNG (Java)         |
  |    - Standard W3C    |        |   - Android & iOS    |    |   - Socle tests, groupes, data   |
  |    - Multi-langage   |        |  - Natif/Hybride/Web |    +----------------------------------+
  |    - Selenium Grid   |        |    - Alt.: Espresso  |    | 6. pytest (Python)               |
  +----------------------+        |      & XCUITest      |    |   - Assertions, fixtures, plugins|
  | 2. Playwright        |        +----------------------+    +----------------------------------+
  |    - Chromium/FF/WebK|                                    | 7. Postman (+Newman) / REST Ass. |
  |    - Auto-wait, trace|                                    |    - Collections API / API Java  |
  |    - JS/TS/Py/Jv/.NET|                                    +----------------------------------+
  +----------------------+
  | 3. Cypress           |        [ MOTS-CLÉS & BDD ]         [ PERFORMANCE & CHARGE ]
  |    - Dans navigateur |        +----------------------+    +----------------------------------+
  |    - Front-end / SPA |        | 8. Robot Framework   |    | 10. JMeter / Gatling / k6        |
  +----------------------+        |    - Mots-clés (Py)  |    |     - Charge (JMeter)            |
  |                               |   - Web/API/DB/Desk. |    |     - Code & CI (Gatling, k6)    |
  |                               +----------------------+    +----------------------------------+
  |                               | 9. Cucumber          |
  |                               |    - BDD (Gherkin)   |
  |                               |    - Given/When/Then |
  |                               +----------------------+

+---------------------------------------------------------------------------------------------------+
|                             COMMENT CHOISIR (L'OUTIL SUIT LE BESOIN)                              |
+---------------------------------------------------------------------------------------------------+
  1. Cible à tester     --> Web, mobile, API, desktop, mainframe, embarqué, performance
  2. Qui écrit les tests --> Dévs (Playwright, pytest) vs équipes mixtes / métier (Robot, Cucumber)
  3. Langage produit     --> Alignement avec la stack de l'équipe pour faciliter maintenance/relecture
  4. Écosystème & marché --> Communauté, documentation, plugins, disponibilité des profils
  5. CI/CD & reporting   --> Headless, parallélisme, JUnit XML, centralisation des résultats

  ==> En pratique : stack hybride (ex. 1 outil UI + 1 outil API + 1 outil perf) unifiée dans le reporting.

+---------------------------------------------------------------------------------------------------+
|                                   EN ENTRETIEN D'EMBAUCHE QA                                    |
+---------------------------------------------------------------------------------------------------+
  [X] Citer uniquement les outils réellement pratiqués en projet
  [X] Justifier le choix technique selon le contexte et les contraintes du projet
  [X] Maîtriser les limites : quoi automatiser vs garder manuel, et comment gérer les tests flaky


#### FRAMEWORKS DE TEST C# / .NET PAR CAS D'USAGE (BEST FIT)
[ TESTS UNITAIRES & .NET ]
+-----------------------------------------------------------------------------------------------+
| - Cas général (Unit testing) : xUnit, NUnit, MSTest, TUnit                                    |
|   --> Méthodes, classes, services et logique métier dans les applications .NET                |
| - Enterprise .NET testing    : MSTest                                                         |
|   --> Équipes très intégrées à Visual Studio, Azure DevOps et l'écosystème Microsoft          |
| - Data-driven unit testing   : NUnit                                                          |
|   --> Suites nécessitant tests paramétrés, test cases et configuration (setup) flexible       |
| - Modern .NET unit testing   : xUnit                                                          |
|   --> Isolation plus propre, exécution parallèle et structure de test simplifiée              |
+-----------------------------------------------------------------------------------------------+

[ BDD ]                              [ AUTOMATISATION NAVIGATEUR ]      [ APPLICATIONS MOBILES ]
+--------------------------------+   +---------------------------+      +----------------------+
| - BDD testing                  |   | - Browser automation      |      | - Mobile app testing |
|   Reqnroll, LightBDD           |   |   Playwright (.NET),      |      |   Appium             |
|   --> Scénarios lisibles et    |   |   Selenium                |      |   --> Android, iOS,  |
|       comportement métier      |   |   --> Apps web multi-     |      |       natif, hybride |
+--------------------------------+   |       navigateurs en C#   |      |       ou web mobile  |
                                     +---------------------------+      +----------------------+

==> Principe clé : Pas un "meilleur" framework unique — le choix dépend du besoin et du contexte.


### PLATEFORMES D'ENTRAINEMENT QA & E2E
                                                         |
                             +---------------------------+---------------------------+
                             |                                                       |
                             v                                                       v
         +----------------------------------------+      +----------------------------------------+
         |  1. ALTERNATIVES E-COMMERCE & METIER   |      |  2. DEFIS TECHNIQUES UI & COMPOSANTS   |
         |     (Parcours proches de Swag Labs)    |      |     (Iframes, Drag & Drop, Shadow DOM) |
         +----------------------------------------+      +----------------------------------------+ 
                           |                                                   |
               +-------+-------+-------+                               +-------+-------+
               |               |       |                               |       |       |
               v               |       v                               v       |       v
          +---------------+    |  +---------------+               +---------+  |  +-----------+
          | Automation    |    |  | Demoblaze     |               | The     |  |  | OrangeHRM |
          | Exercise      |    |  |               |               | Internet|  |  | Demo      |
          | - E2E complet |    |  | - Popups/Alert|               | - Iframe|  |  | - ERP/RH  |
          | - API REST    |    |  | - Modales     |               | - Upload|  |  | - Roles   |
          +---------------+    |  +---------------+               +---------+  |  +-----------+
                               |                                               |
                               v                                               v
                       +-----------------+                            +-----------------+
                       | ParaBank        |                            | DemoQA          |
                       | - Banque E2E    |                            | - Formulaires   |
                       | - REST / SOAP   |                            | - Widgets/Tables|
                       +-----------------+                            +-----------------+
                               |
               +---------------+---------------+
               |               |               |
               v               v               v
        +-------------+ +-------------+ +-------------+
        | OpenCart    | | Magento /   | | Practice    |
        | Demo        | | Luma Demo   | | Software    |
        | - Taxes     | | - Variantes | | Testing     |
        | - Commandes | | - Pagination| | - Angular   |
        +-------------+ +-------------+ +-------------+

+-----------------------------------+-----------------------------------+------------------------------------------+
| Plateforme                        | Catégorie                         | Points forts pour l'automatisation       |
+-----------------------------------+-----------------------------------+------------------------------------------+
| Automation Exercise               | E-commerce complet + API          | Login, catalogue, paiement, facture, API |
| ParaBank (Parasoft)               | Application Bancaire              | Transactions complexes, REST & SOAP      |
| OpenCart Demo (Naveen)            | Boutique réaliste                 | Calcul des taxes, comparaison, adresses  |
| Demoblaze                         | E-commerce léger (type Swag Labs) | Alertes JS, modales de login/commande    |
| Magento / Luma Demo               | E-commerce avancé                 | Variantes (tailles/couleurs), pagination |
| Practice Software Testing         | App moderne (Angular/API)         | Filtres avancés, profils prédéfinis, PDF |
+-----------------------------------+-----------------------------------+------------------------------------------+
| The Internet (Herokuapp)          | Composants techniques isolés      | Iframes, Drag & Drop, Shadow DOM, Upload |
| DemoQA                            | Widgets & Formulaires             | Calendriers, auto-complétion, tables     |
| OrangeHRM Demo                    | ERP / Application RH              | Gestion des rôles, workflows d'approb.   |
+-----------------------------------+-----------------------------------+------------------------------------------+