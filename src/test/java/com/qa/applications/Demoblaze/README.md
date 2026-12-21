# Projet Demoblaze — tests UI Selenium Java

Framework d'automatisation des tests interface de la boutique **[Demoblaze](https://www.demoblaze.com/)**.

La structure est **hybride** : page objects + composants réutilisables, configuration externalisée, cycle de vie centralisé et logging maîtrisé. Il n'y a **pas de structure Cucumber/BDD** dans ce package.

## Stack technique

| Élément | Version / choix |
|---|---|
| Langage | Java 17 |
| Navigateur | Selenium 4 (`ChromeDriver`) |
| Pilotage du driver | WebDriverManager (`io.github.bonigarcia`) |
| Tests | JUnit 4 (`@Test`, `@Before`, `@After`, `@Rule`) |
| Assertions | `org.junit.Assert` |
| Build | Maven |
| Logging | SLF4J + binding Log4j2 (`log4j-slf4j-impl`) |

## Prérequis

- JDK 17
- Maven 3.9+ (ou exécution depuis l'IDE avec le runner JUnit 4)
- Google Chrome installé
- Accès réseau : WebDriverManager récupère le binaire `chromedriver` et le site cible est en ligne

## Arborescence

```
src/test/java/com/qa/applications/Demoblaze/
├── README.md                       # ce document
├── base/
│   ├── BaseTest.java               # cycle de vie de chaque test
│   └── BasePage.java               # actions Selenium communes
├── config/
│   ├── ConfigReader.java           # lecture de demoblaze.properties
│   └── DriverFactory.java          # création du navigateur Chrome
├── pages/
│   ├── HomePage.java               # grille produits (getAllCards) + carrousel/catégories
│   └── components/
│       ├── NavbarComponent.java    # barre de navigation
│       ├── CardComponent.java      # UNE carte produit (locateurs relatifs à sa racine)
│       ├── CarouselComponent.java  # carrousel d'images
│       ├── ContactComponent.java   # modale Contact
│       ├── AboutUsComponent.java   # modale About us
│       ├── LogInComponent.java     # modale Log in
│       └── SignUpComponent.java    # modale Sign up
└── tests/
    └── HomeTests.java              # scénarios d'accueil

src/test/resources/
├── demoblaze.properties            # URL, timeouts, mot de passe
├── simplelogger.properties         # masquage des logs WebDriverManager (fallback)
├── log4j2-test.xml                 # configuration active du logging
└── xml/
    ├── testng.xml                  # suite par défaut du dépôt (autres projets)
    └── demoblaze-testng.xml        # suite TestNG historique (voir « État d'avancement »)
```

## Description des couches

### `base/BaseTest.java`

Socle de tous les tests (`HomeTests extends BaseTest`) :

- `@Before setUp()` :
  - crée le navigateur via `DriverFactory.createChromeDriver()` et vérifie qu'il n'est pas `null` ;
  - applique l'**attente implicite** lue dans la configuration (`timeout.implicit.seconds`) ;
  - ouvre l'**URL de base** lue dans la configuration (`base.url`) ;
  - affiche un message de démarrage.
- `@After tearDown()` : ferme toujours le navigateur (`driver.quit()`) et journalise la fermeture.
- `@Rule public final TestName testName` : donne accès au nom du test en cours.
- `methodName()` : retourne ce nom (ou `""` si appelé hors d'un test) — utile pour les logs et les futures captures.

### `base/BasePage.java`

Classe mère des pages et composants. Elle détient le `WebDriver` (`protected`) et expose les helpers suivants :

| Méthode | Rôle |
|---|---|
| `click(By locator)` | clic + message de trace |
| `fill(By locator, String text)` | `clear()` puis `sendKeys()` + trace |
| `text(By locator)` | lecture du texte + trace |
| `attribute(By locator, String attribute)` | lecture d'un attribut + trace |
| `isDisplayed(By locator, String text)` | visibilité de l'élément |
| `getAllElements(By locator)` | **tous** les éléments correspondants (`findElements`) ; liste vide si aucun |
| `text(WebElement root, By locator)` | texte dans le contexte d'un élément déjà localisé (ex. : une seule carte) |
| `attribute(WebElement root, By locator, String attribute)` | attribut dans ce même contexte |

Les `NoSuchElementException` sont interceptées et journalisées (`fillInStackTrace`) pour éviter un arrêt brutal du scénario. `getAllElements()` sert de base aux collections de composants (voir `HomePage.getAllCards()`).

### `config/ConfigReader.java`

Charge `demoblaze.properties` depuis le classpath :

- `getProperty(String key)` — accès générique ;
- `getBaseUrl()` — valeur de `base.url` (contrôle de présence) ;
- `getImplicitWaitSeconds()` — valeur de `timeout.implicit.seconds` (défaut `0`).

### `config/DriverFactory.java`

- `WebDriverManager.chromedriver().setup()` puis `new ChromeDriver()` ;
- fenêtre **maximisée** ;
- retour `null` en cas de `WebDriverException` (le test échoue alors sur l'assertion de `BaseTest`) ;
- deux loggers JUL (`org.openqa.selenium` et `...CdpVersionFinder`) passés en `Level.OFF` pour masquer l'alerte CDP.

### `pages/components/NavbarComponent.java`

Tous les localisateurs de la barre de navigation sont encapsulés ici (ids stables et sélecteurs CSS basés sur `data-target`) :

| Localisateur | Cible |
|---|---|
| `BRAND_HOME` | logo « PRODUCT STORE » |
| `HOME_LINK` | lien `Home` |
| `CONTACT_LINK` | modale `#exampleModal` |
| `ABOUT_US_LINK` | modale `#videoModal` |
| `CART_LINK` | `#cartur` |
| `LOGIN_LINK` / `SIGNUP_LINK` | `#login2` / `#signin2` |

Méthodes : `openHome()`, `openContact()`, `openAboutUs()`, `openCart()`, `openLoginModal()`, `openSignUpModal()`, `getTitleOfNavbar()`.

### `pages/HomePage.java`

Page d'accueil (`extends BasePage`). Le localisateur `#tbodyid .card` représente **chaque** carte produit injectée par le JavaScript de Demoblaze. Une seule méthode définit la collection complète : `getAllCards()`.

```java
private static final By cards = By.cssSelector("#tbodyid .card");

public List<CardComponent> getAllCards() {
    List<CardComponent> allCards = new ArrayList<>();
    for (WebElement cardElement : getAllElements(cards)) {
        allCards.add(new CardComponent(driver, cardElement));
    }
    return allCards;
}
```

Le carrousel et les catégories restent à compléter.

### `pages/components/CardComponent.java`

Composant « un seul card » appelé par `HomePage`. Son constructeur reçoit le `WebDriver` **et** la racine `<div class="card h-100">` de cette carte ; tous ses locateurs sont **relatifs** à cette racine (`a img.card-img-top`, `.card-block .card-title a`, `.card-block h5`, `.card-block p#article`). Ainsi `getCardProdTitle()`, `getCardProdPrice()`, `getCardProdDesc()`, `getCardProdImageSrc()`, `isDisplayed()` et `checkCardProdExist(String)` lisent toujours la carte courante, jamais la première du document.

### `tests/HomeTests.java`

Scénarios JUnit 4 : titre, URL, grille produit, ouverture des modales (Contact, About us, Log in, Sign up), ouverture du panier et navigation du carrousel.

`homePageAllCardsAreDisplayed()` montre la consommation de la collection :

```java
List<CardComponent> allCards = homePage.getAllCards();
for (CardComponent card : allCards) {
    Assert.assertTrue(card.isDisplayed());
    Assert.assertFalse(card.getCardProdTitle().isEmpty());
}
```

Le `TestWatcher` de `BaseTest` affiche le résultat avec le nom du test grâce à `methodName()`.

## Configuration — `src/test/resources/demoblaze.properties`

| Propriété | Valeur actuelle | Utilisation |
|---|---|---|
| `base.url` | `https://www.demoblaze.com/` | URL ouverte par `BaseTest.setUp()` |
| `browser` | `chrome` | référence documentaire (la fabrique est actuellement Chrome uniquement) |
| `timeout.explicit.seconds` | `15` | réservé aux futures attentes explicites |
| `timeout.implicit.seconds` | `10` | attente implicite appliquée dans `BaseTest` |
| `timeout.alert.seconds` | `3` | réservé aux futures alertes JavaScript |
| `user.password` | `Test@123` | mot de passe de test |

## Logging

- **`log4j2-test.xml`** est la configuration **active** : le projet utilise le binding `log4j-slf4j-impl`. Le logger `io.github.bonigarcia` est réglé en `level="off"` avec `additivity="false"`, ce qui supprime les deux lignes de démarrage de WebDriverManager ; la racine reste en `info` pour les autres logs.
- **`simplelogger.properties`** contient l'équivalent `org.slf4j.simpleLogger.log.io.github.bonigarcia=off` pour le cas où le binding `slf4j-simple` serait utilisé à la place.
- Les messages métier (`Browser is initialized...`, clics, saisies) passent par `System.out.println`.

## Exécution

Avec Maven (profil JUnit 4, puisque les tests de ce package utilisent JUnit 4) :

```powershell
mvn test -Pjunit4
mvn test -Pjunit4 -Dtest=HomeTests
```

Depuis un IDE : exécuter `HomeTests` avec le runner **JUnit 4**.

> Le profil par défaut du `pom.xml` utilise le provider TestNG et la suite `xml/testng.xml` : il ne découvrira pas ces tests JUnit 4. D'où l'usage de `-Pjunit4`.

## Conventions

- Les localisateurs restent dans les pages/composants ; les tests ne manipulent pas `By` directement.
- Un navigateur neuf et maximal par test, toujours fermé dans `@After`.
- Attente implicite définie une seule fois dans `BaseTest` ; ne pas la mélanger avec `WebDriverWait` dans la même session.
- Aucun `Thread.sleep()`.
- `methodName()` est utilisée pour les messages de fin de test.

## État d'avancement

| Brique | État |
|---|---|
| `BaseTest`, `BasePage`, `ConfigReader`, `DriverFactory` | ✅ en place |
| `NavbarComponent`, composants de modales | ✅ en place |
| `HomeTests` (titre, URL, cartes, modales, panier, carrousel) | ✅ en place |
| Logging WebDriverManager / CDP | ✅ masqué |
| `HomePage` grille produits + `CardComponent` | ✅ en place (9 cartes affichées) |
| `HomePage` carrousel / catégories | 🚧 à compléter |
| Pages Login / Cart / Checkout | ❌ à créer |
| Suite `xml/demoblaze-testng.xml` | ⚠️ historique : référence des classes supprimées (`AuthenticationTest`, `CatalogTest`, `CartTest`, `CheckoutTest`) — à régénérer si vous repassez sous TestNG |
| Rapport ExtentReports | ❌ non présent dans ce package |

## Ajouter un scénario

1. Créer le composant ou la page dans `pages/` ou `pages/components/` en `extends BasePage` ; y déclarer les `By` et les méthodes d'action.
2. Créer la classe de test dans `tests/` en `extends BaseTest`.
3. Utiliser `driver` (fourni par la classe mère), appeler les méthodes du page object et asserter avec `org.junit.Assert`.
4. Ajouter au besoin une clé dans `demoblaze.properties` et un getter dans `ConfigReader`.



src/test/
├── java/com/qa/demoblaze/
│   ├── base/
│   │   ├── BasePage.java             # Méthodes communes Selenium (clics, saisies, attentes explicites, alertes JS)
│   │   └── BaseTest.java             # Initialisation/fermeture WebDriver (@Before, @After JUnit 4)
│   ├── config/
│   │   ├── ConfigReader.java         # Lecture des propriétés (URL, navigateur, timeouts)
│   │   └── DriverFactory.java        # Gestion centralisée des navigateurs (Chrome, Firefox, Edge)
│   ├── models/
│   │   ├── User.java                 # Modèle POJO (username, password)
│   │   ├── OrderDetails.java         # Modèle POJO commande (name, country, city, card, month, year)
│   │   └── ContactMessage.java       # Modèle POJO contact (email, name, message)
│   ├── pages/
│   │   ├── components/
│   │   │   ├── NavbarComponent.java  # Menu haut : Home, Contact, About us, Cart, Log in, Log out, Sign up
│   │   │   ├── LoginModal.java       # Fenêtre modale Log in (Username, Password, Close, Log in)
│   │   │   ├── SignUpModal.java      # Fenêtre modale Sign up (Username, Password, Close, Sign up)
│   │   │   ├── ContactModal.java     # Fenêtre modale New message (Contact Email, Name, Message)
│   │   │   └── PlaceOrderModal.java  # Fenêtre modale de validation d'achat dans le panier
│   │   ├── HomePage.java             # Carrousel, catégories (Phones, Laptops, Monitors), grille produits
│   │   ├── ProductDetailPage.java    # Fiche produit, prix, description, bouton "Add to cart"
│   │   └── CartPage.java             # Liste des articles ajoutés, suppression, total, bouton "Place Order"
│   ├── tests/
│   │   ├── AuthTests.java            # Scénarios Sign up, Log in valide/invalide, Log out
│   │   ├── CatalogTests.java         # Filtrage par catégories (Phones, Laptops, Monitors), carrousel
│   │   ├── CartTests.java            # Ajout au panier, vérification prix/total, suppression produit
│   │   ├── CheckoutTests.java        # Parcours complet d'achat (End-to-End) et confirmation
│   │   └── ContactTests.java         # Envoi d'un message via la modale Contact
│   └── suites/
│       └── SmokeTestSuite.java       # Suite JUnit 4 (@RunWith(Suite.class)) pour lancer les tests critiques
└── resources/
├── config.properties             # base.url=https://www.demoblaze.com/, browser=chrome
└── testdata/
└── users.json                # Jeux de données de test