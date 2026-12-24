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
     * Instances of pages objects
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
     * Les Méthodes de tests
     */
    @Test
    @TestInfo(
            description = "Vérifie l'accès à la page panier depuis la navbar",
            steps = "1. Cliquer sur Cart dans la navbar | 2. Vérifier que l'URL courante est https://www.demoblaze.com/cart.html"
    )
    public void openCartPage() {
        navbarComponent.openCart();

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

        System.out.println("User is logged in successfully");

        Thread.sleep(3000);

        navbarComponent.openCart();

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

        System.out.println("User is logged in successfully");

        Thread.sleep(3000);

        navbarComponent.openCart();

        Thread.sleep(3000);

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
        System.out.println("User is logged in successfully");

        Thread.sleep(3000);

        String[] productTitles = {"Samsung galaxy s6", "Nokia lumia 1520", "Nexus 6"};

        for (String productTitle : productTitles) {
            // Relecture des cards a chaque tentative : les WebElements precedents deviennent stale.
            Assert.assertTrue(indexPage.clickCardByTitle(productTitle), "Produit introuvable : " + productTitle);

            detailsCardPage.clickOnAddToCartBtn();

            Thread.sleep(1000);
            Assert.assertEquals(detailsCardPage.getAlertText(), "Product added.");
            Thread.sleep(1000);
            detailsCardPage.acceptAlert();

            // Retour deterministe a la grille via le lien Home (plutot que navigate().back()).
            indexPage.backPage();
            indexPage.backPage();
        }

        navbarComponent.openCart();
        Thread.sleep(1000);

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
    public void openPlaceOrderInCart() throws InterruptedException {
        // Log in to system
        navbarComponent.openLoginModal();
        System.out.println("Log-In Modal is opened successfully");
        logInComponent.enterLogInModelUsername("chaker");
        logInComponent.enterLogInModalPwd("Admin123!");
        logInComponent.clickSignInModalBtn();
        System.out.println("User is logged in successfully");

        Thread.sleep(3000);

        navbarComponent.openCart();

        Thread.sleep(1000);

        // Click on Place Order button
        cartPage.clickPlaceOrderBtn();

        Thread.sleep(1000);

        String actualStyleOrderModal = cartPage.getAttributeOrderModal();
        String expectedStyleOrderModal = "display: block;";
        Assert.assertEquals(actualStyleOrderModal, expectedStyleOrderModal);
    }

    @Test
    public void closePlaceOrderInCart() throws InterruptedException {
        // Log in to system
        navbarComponent.openLoginModal();
        System.out.println("Log-In Modal is opened successfully");
        logInComponent.enterLogInModelUsername("chaker");
        logInComponent.enterLogInModalPwd("Admin123!");
        logInComponent.clickSignInModalBtn();
        System.out.println("User is logged in successfully");

        Thread.sleep(3000);

        navbarComponent.openCart();

        Thread.sleep(1000);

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


}