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
