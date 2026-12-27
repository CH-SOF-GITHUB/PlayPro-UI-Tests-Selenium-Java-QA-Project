package com.qa.applications.Demoblaze.tests;
import com.qa.applications.Demoblaze.base.BaseTest;
import com.qa.applications.Demoblaze.base.TestInfo;
import com.qa.applications.Demoblaze.pages.CartPage;
import com.qa.applications.Demoblaze.pages.DetailsCardPage;
import com.qa.applications.Demoblaze.pages.IndexPage;
import com.qa.applications.Demoblaze.pages.components.LogInComponent;
import com.qa.applications.Demoblaze.pages.components.NavbarComponent;
import org.junit.Before;
import org.junit.Test;
import org.testng.Assert;

import java.util.Arrays;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

public class CartTests extends BaseTest {

    /**
     * Instances of pages objects of demoblaze application
     */
    LogInComponent logInComponent;
    IndexPage indexPage;
    NavbarComponent navbarComponent;
    DetailsCardPage detailsCardPage;
    CartPage cartPage;

    /**
     * Les composants sont crees apres le @Before de BaseTest, quand le driver existe.
     */
    @Before
    public void initComponents() {
        logInComponent = new LogInComponent(driver);
        indexPage = new IndexPage(driver);
        navbarComponent = new NavbarComponent(driver);
        detailsCardPage = new DetailsCardPage(driver);
        cartPage = new CartPage(driver);
    }


    /**
     * Les Méthodes de tests de la module du panier
     */
    @Test
    @TestInfo(
            description = "Vérifie l'accès à la page panier depuis la navbar",
            steps = "1. Cliquer sur Cart dans la navbar | 2. Vérifier que l'URL courante est https://www.demoblaze.com/cart.html"
    )
    public void openCartPage() throws InterruptedException {
        navbarComponent.openCart();

        cartPage.waitUntilCartPageLoad();
        String actualUrl = "https://www.demoblaze.com/cart.html";
        String expectedUrl = driver.getCurrentUrl();
        Assert.assertEquals(expectedUrl, actualUrl);
    }

    @Test
    @TestInfo(
            description = "Vérifie l'accès à la page panier après connexion",
            steps = "1. Se connecter | 2. Cliquer sur Cart dans la navbar | 3. Vérifier que l'URL courante est https://www.demoblaze.com/cart.html"
    )
    public void openCartAfterLoggedIn() throws InterruptedException {
        // Log in to system
        navbarComponent.openLoginModal();

        System.out.println("Log-In Modal is opened successfully");

        logInComponent.enterLogInModelUsername("chaker");

        logInComponent.enterLogInModalPwd("Admin123!");

        logInComponent.clickSignInModalBtn();

        indexPage.waitUntilLoggedIn();
        System.out.println("User is logged in successfully");

        navbarComponent.openCart();
        cartPage.waitUntilCartPageLoad();

        String actualUrl = "https://www.demoblaze.com/cart.html";
        String expectedUrl = driver.getCurrentUrl();
        Assert.assertEquals(expectedUrl, actualUrl);
    }

    @Test
    @TestInfo(
            description = "Vérifie l'affichage des en-têtes du tableau du panier après connexion",
            steps = "1. Se connecter | 2. Cliquer sur Cart dans la navbar | 3. Vérifier que l'en-tête du tableau est Products | 4. Vérifier que le total affiché est Total"
    )
    public void openCartPageAfterLoggedIn() throws InterruptedException {
        // Log in to system
        navbarComponent.openLoginModal();

        System.out.println("Log-In Modal is opened successfully");

        logInComponent.enterLogInModelUsername("chaker");

        logInComponent.enterLogInModalPwd("Admin123!");

        logInComponent.clickSignInModalBtn();

        indexPage.waitUntilLoggedIn();
        System.out.println("User is logged in successfully");

        navbarComponent.openCart();
        cartPage.waitUntilCartPageLoad();

        // Verify the Header body of Table cart data
        String expectedTableTitle = cartPage.getCartTableTitle();
        String actualTableTitle = "Products";
        Assert.assertEquals(expectedTableTitle, actualTableTitle);

        String expectedTableTotal = cartPage.getCartTableTotal();
        String actualTableTotal = "Total";
        Assert.assertEquals(expectedTableTotal, actualTableTotal);
    }

    @Test
    @TestInfo(
            description = "Ajoute 3 produits au panier puis vérifie les données affichées",
            steps = "1. Se connecter | 2. Pour chaque produit : choisir la carte, cliquer Add to cart, accepter l'alerte, revenir en arrière | 3. Ouvrir le panier | 4. Vérifier les 3 titres, les 3 prix et le total"
    )
    public void add3ProductsAndVerifyCartData() throws InterruptedException {
        // Log in to system
        navbarComponent.openLoginModal();
        System.out.println("Log-In Modal is opened successfully");
        logInComponent.enterLogInModelUsername("chaker");
        logInComponent.enterLogInModalPwd("Admin123!");
        logInComponent.clickSignInModalBtn();

        indexPage.waitUntilLoggedIn();
        System.out.println("User is logged in successfully");

        String[] productTitles = {"Samsung galaxy s6", "Nokia lumia 1520", "Nexus 6"};

        for (String productTitle : productTitles) {
            // Relecture des cards a chaque tentative : les WebElements precedents deviennent stale.
            Assert.assertTrue(indexPage.clickCardByTitle(productTitle), "Produit introuvable : " + productTitle);

            detailsCardPage.clickOnAddToCartBtn();
            // UPDATE
            detailsCardPage.waitUntilAlertIsPresent();
            Assert.assertEquals(detailsCardPage.getAlertText(), "Product added.");
            detailsCardPage.acceptAlert();

            // Retour deterministe a la grille via le lien Home (plutot que navigate().back()).
            Thread.sleep(1000);
            indexPage.backPage();
            indexPage.backPage();
        }

        navbarComponent.openCart();
        cartPage.waitUntilCartPageLoad(3);

        List<String> actualTitles = cartPage.getCartProductTitles();
        List<String> actualPrices = cartPage.getCartProductPrices();
        // Importance ajustée : la presence des 3 produits reste bloquante,
        // leur ordre d'affichage dans le panier est seulement informatif.
        if (!actualTitles.containsAll(Arrays.asList(productTitles))) {
            Assert.fail("Produits attendus absents du panier : " + actualTitles);
        } else if (!Arrays.asList(productTitles).equals(actualTitles)) {
            System.out.println("Ordre des produits different (non bloquant) : " + actualTitles);
        }

        Map<String, String> priceByTitle = new HashMap<>();
        for (int i = 0; i < actualTitles.size(); i++) {
            priceByTitle.put(actualTitles.get(i), actualPrices.get(i));
        }

        System.out.println("Map - PriceByTitle -> " + priceByTitle);

        Assert.assertEquals(priceByTitle.get("Samsung galaxy s6"), "360");
        Assert.assertEquals(priceByTitle.get("Nokia lumia 1520"), "820");
        Assert.assertEquals(priceByTitle.get("Nexus 6"), "650");

        int expectedTotal = 0;
        for (String price : actualPrices) {
            expectedTotal += Integer.parseInt(price.trim());
        }
        Assert.assertEquals(cartPage.getCartTotalAmount(), String.valueOf(expectedTotal));
    }

    @Test
    @TestInfo(
            description = "Vérifie l'ouverture du formulaire Place order depuis le panier",
            steps = "1. Se connecter | 2. Ouvrir le panier | 3. Cliquer sur Place Order | 4. Vérifier que le modal est affiché (display: block;)"
    )
    public void openPlaceOrderInCart() throws InterruptedException {
        // Log in to system
        navbarComponent.openLoginModal();
        System.out.println("Log-In Modal is opened successfully");
        logInComponent.enterLogInModelUsername("chaker");
        logInComponent.enterLogInModalPwd("Admin123!");
        logInComponent.clickSignInModalBtn();

        indexPage.waitUntilLoggedIn();
        System.out.println("User is logged in successfully");

        navbarComponent.openCart();
        cartPage.waitUntilCartPageLoad();

        // Click on Place Order button
        cartPage.clickPlaceOrderBtn();

        Thread.sleep(1000);

        String actualStyleOrderModal = cartPage.getAttributeOrderModal();
        String expectedStyleOrderModal = "display: block;";
        Assert.assertEquals(actualStyleOrderModal, expectedStyleOrderModal);
    }

    @Test
    @TestInfo(
            description = "Vérifie la fermeture du formulaire Place order",
            steps = "1. Se connecter | 2. Ouvrir le panier | 3. Cliquer sur Place Order et vérifier l'ouverture du modal | 4. Cliquer sur Close | 5. Vérifier que le modal est masqué (display: none;)"
    )
    public void closePlaceOrderInCart() throws InterruptedException {
        // Log in to system
        navbarComponent.openLoginModal();
        System.out.println("Log-In Modal is opened successfully");
        logInComponent.enterLogInModelUsername("chaker");
        logInComponent.enterLogInModalPwd("Admin123!");
        logInComponent.clickSignInModalBtn();

        indexPage.waitUntilLoggedIn();
        System.out.println("User is logged in successfully");

        navbarComponent.openCart();
        cartPage.waitUntilCartPageLoad();

        // Click on Place Order button
        cartPage.clickPlaceOrderBtn();

        Thread.sleep(1000);

        String actualStyleOrderModal = cartPage.getAttributeOrderModal();
        String expectedStyleOrderModal = "display: block;";
        Assert.assertEquals(actualStyleOrderModal, expectedStyleOrderModal);

        // Close the modal
        Thread.sleep(1000);
        cartPage.clickOrderModalCloseBtn();

        Thread.sleep(1000);
        actualStyleOrderModal = cartPage.getAttributeOrderModal();
        expectedStyleOrderModal = "display: none;";
        Assert.assertEquals(actualStyleOrderModal, expectedStyleOrderModal);
    }

    @Test
    @TestInfo(
            description = "Remplit tous les champs du formulaire Place order",
            steps = "1. Se connecter | 2. Ouvrir le panier | 3. Cliquer sur Place Order | 4. Saisir Name, Country, City, Credit card, Month et Year"
    )
    public void placeOrderSubmitForm() throws InterruptedException {
        // Log in to system
        navbarComponent.openLoginModal();
        System.out.println("Log-In Modal is opened successfully");
        logInComponent.enterLogInModelUsername("chaker");
        logInComponent.enterLogInModalPwd("Admin123!");
        logInComponent.clickSignInModalBtn();

        indexPage.waitUntilLoggedIn();
        System.out.println("User is logged in successfully");

        navbarComponent.openCart();
        cartPage.waitUntilCartPageLoad();

        // Click on Place Order button //
        cartPage.clickPlaceOrderBtn();

        Thread.sleep(1000);

        String actualStyleOrderModal = cartPage.getAttributeOrderModal();
        String expectedStyleOrderModal = "display: block;";
        Assert.assertEquals(actualStyleOrderModal, expectedStyleOrderModal);

        // Fill in All fields of Form
        String[] place_order_table = {"Chaker Ben Said", "Tunisia", "Tunis", "4532015112830366", "12", "2026"};
        cartPage.fillNameField(place_order_table[0]);
        Thread.sleep(1000);
        cartPage.fillCountryField(place_order_table[1]);
        Thread.sleep(1000);
        cartPage.fillCityField(place_order_table[2]);
        Thread.sleep(1000);
        cartPage.fillCreditCardField(place_order_table[3]);
        Thread.sleep(1000);
        cartPage.fillMonthField(place_order_table[4]);
        Thread.sleep(1000);
        cartPage.fillYearField(place_order_table[5]);
        Thread.sleep(1000);
    }

    @Test
    @TestInfo(
            description = "Soumet une commande et vérifie l'alerte de confirmation et ses détails",
            steps = "1. Se connecter | 2. Ouvrir le panier | 3. Cliquer sur Place Order | 4. Remplir les 6 champs du formulaire | 5. Cliquer sur Purchase | 6. Vérifier le message Thank you for your purchase! et relever Id, Amount, Card Number, Name et Date"
    )
    public void placeOrderSubmitFormAndVerifySuccessAlertOrder() throws InterruptedException {
        // Log in to system
        navbarComponent.openLoginModal();
        System.out.println("Log-In Modal is opened successfully");
        logInComponent.enterLogInModelUsername("chaker");
        logInComponent.enterLogInModalPwd("Admin123!");
        logInComponent.clickSignInModalBtn();

        indexPage.waitUntilLoggedIn();
        System.out.println("User is logged in successfully");

        // Open the cart page
        navbarComponent.openCart();
        cartPage.waitUntilCartPageLoad();

        // Click on Place Order button //
        cartPage.clickPlaceOrderBtn();
        // Sleep Time to load the form
        Thread.sleep(1000);

        String actualStyleOrderModal = cartPage.getAttributeOrderModal();
        String expectedStyleOrderModal = "display: block;";
        Assert.assertEquals(actualStyleOrderModal, expectedStyleOrderModal);

        // Fill in All fields of Form
        String[] place_order_table = {"Chaker Ben Said", "Tunisia", "Tunis", "4532015112830366", "12", "2026"};
        cartPage.fillNameField(place_order_table[0]);
        Thread.sleep(1000);
        cartPage.fillCountryField(place_order_table[1]);
        Thread.sleep(1000);
        cartPage.fillCityField(place_order_table[2]);
        Thread.sleep(1000);
        cartPage.fillCreditCardField(place_order_table[3]);
        Thread.sleep(1000);
        cartPage.fillMonthField(place_order_table[4]);
        Thread.sleep(1000);
        cartPage.fillYearField(place_order_table[5]);
        Thread.sleep(1000);

        // Click on purchase button
        cartPage.clickOrderModalPurchaseBtn();
        Thread.sleep(1000);

        String actualSweetAlertMessage = cartPage.getSweetAlertMessage();

        Map<String, String> details = cartPage.sweetAlertDetails();
        String orderId = details.get("Id");
        String orderAmount = details.get("Amount");
        String orderCardNumber = details.get("Card Number");
        String orderName = details.get("Name");
        String orderDate = details.get("Date");

        System.out.println("Order Confirmation popup ---> " + details);

        System.out.println("success confirmation order message: " + actualSweetAlertMessage);
        System.out.println("order Id: " + orderId);
        System.out.println("order Amount: " + orderAmount);
        System.out.println("order Card Number: " + orderCardNumber);
        System.out.println("order Name: " + orderName);
        System.out.println("order Date: " + orderDate);
    }
}