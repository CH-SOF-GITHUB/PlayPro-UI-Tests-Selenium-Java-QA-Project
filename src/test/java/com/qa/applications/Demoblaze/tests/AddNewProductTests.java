package com.qa.applications.Demoblaze.tests;

import com.qa.applications.Demoblaze.base.BaseTest;
import com.qa.applications.Demoblaze.pages.DetailsCardPage;
import com.qa.applications.Demoblaze.pages.IndexPage;
import com.qa.applications.Demoblaze.pages.components.CardComponent;
import com.qa.applications.Demoblaze.pages.components.LogInComponent;
import com.qa.applications.Demoblaze.pages.components.NavbarComponent;
import org.junit.Before;
import org.junit.Test;
import org.testng.Assert;

import java.util.List;

public class AddNewProductTests extends BaseTest {

    /**
     * Instances of pages objects
     */
    LogInComponent logInComponent;
    IndexPage indexPage;
    NavbarComponent navbarComponent;
    DetailsCardPage detailsCardPage;

    /**
     * Les composants sont crees apres le @Before de BaseTest, quand le driver existe.
     */
    @Before
    public void initComponents() {
        logInComponent = new LogInComponent(driver);
        indexPage = new IndexPage(driver);
        navbarComponent = new NavbarComponent(driver);
        detailsCardPage = new DetailsCardPage(driver);
    }


    /**
     * Les Méthodes de tests
     */
    @Test
    public void indexPageOpenTheSamsungGalaxyS6CardPage() throws InterruptedException {
        // Log in to system
        navbarComponent.openLoginModal();

        System.out.println("Log-In Modal is opened successfully");

        logInComponent.enterLogInModelUsername("chaker");

        logInComponent.enterLogInModalPwd("Admin123!");

        logInComponent.clickSignInModalBtn();

        indexPage.waitUntilLoggedIn();
        System.out.println("User is logged in successfully");

        // Click on The Samsung Galaxy S6 Card
        List<CardComponent> allCards = indexPage.getAllCards();
        Assert.assertEquals(allCards.size(), 9);

        CardComponent target = null;
        for (CardComponent card : allCards) {
            if (card.getCardProdTitle().trim().equals("Samsung galaxy s6")) {
                target = card;
                break;
            }
        }
        //Assert.assertNotNull("Product card 'Samsung galaxy s6' not found", target);
        Assert.assertNotNull(target);
        target.clickCardProd();

        String expectedUrl = "https://www.demoblaze.com/prod.html?idp_=1";
        String actualUrl = driver.getCurrentUrl();
        Assert.assertEquals(actualUrl, expectedUrl);
    }

    @Test
    public void indexPageOpenTheSamsungGalaxyS6AndCheckDetailsTitle() throws InterruptedException {
        // Log in to system
        navbarComponent.openLoginModal();

        System.out.println("Log-In Modal is opened successfully");

        logInComponent.enterLogInModelUsername("chaker");

        logInComponent.enterLogInModalPwd("Admin123!");

        logInComponent.clickSignInModalBtn();

        indexPage.waitUntilLoggedIn();
        System.out.println("User is logged in successfully");

        // Click on The Samsung Galaxy S6 Card
        List<CardComponent> allCards = indexPage.getAllCards();
        Assert.assertEquals(allCards.size(), 9);

        CardComponent target = null;
        for (CardComponent card : allCards) {
            if (card.getCardProdTitle().trim().equals("Samsung galaxy s6")) {
                target = card;
                break;
            }
        }
        //Assert.assertNotNull("Product card 'Samsung galaxy s6' not found", target);
        Assert.assertNotNull(target);
        target.clickCardProd();

        String expectedUrl = "https://www.demoblaze.com/prod.html?idp_=1";
        String actualUrl = driver.getCurrentUrl();
        Assert.assertEquals(actualUrl, expectedUrl);

        // Verify For This Card Of Product the expected and Correct data
        String actualDetailsTitle = detailsCardPage.getDetailsTitle();
        String expectedDetailsTitle = "Samsung galaxy s6";
        Assert.assertEquals(actualDetailsTitle, expectedDetailsTitle);
    }

    @Test
    public void indexPageOpenTheSamsungGalaxyS6AndCheckDetailsPrice() throws InterruptedException {
        // Log in to system
        navbarComponent.openLoginModal();

        System.out.println("Log-In Modal is opened successfully");

        logInComponent.enterLogInModelUsername("chaker");

        logInComponent.enterLogInModalPwd("Admin123!");

        logInComponent.clickSignInModalBtn();

        indexPage.waitUntilLoggedIn();
        System.out.println("User is logged in successfully");

        // Click on The Samsung Galaxy S6 Card
        List<CardComponent> allCards = indexPage.getAllCards();
        Assert.assertEquals(allCards.size(), 9);

        CardComponent target = null;
        for (CardComponent card : allCards) {
            if (card.getCardProdTitle().trim().equals("Samsung galaxy s6")) {
                target = card;
                break;
            }
        }
        //Assert.assertNotNull("Product card 'Samsung galaxy s6' not found", target);
        Assert.assertNotNull(target);
        target.clickCardProd();

        String expectedUrl = "https://www.demoblaze.com/prod.html?idp_=1";
        String actualUrl = driver.getCurrentUrl();
        Assert.assertEquals(actualUrl, expectedUrl);

        // Verify For This Card Of Product the expected and Correct data
        int actualDetailsPrice = Integer.parseInt(detailsCardPage.getDetailsPrice().substring(1, 4));

        //int expectedDetailsPrice = Integer.parseInt("$360".substring(1));
        Assert.assertEquals(actualDetailsPrice, 360);
    }

    @Test
    public void indexPageOpenTheSamsungGalaxyS6AndCheckDetailsDescription() throws InterruptedException {
        // Log in to system
        navbarComponent.openLoginModal();

        System.out.println("Log-In Modal is opened successfully");

        logInComponent.enterLogInModelUsername("chaker");

        logInComponent.enterLogInModalPwd("Admin123!");

        logInComponent.clickSignInModalBtn();

        indexPage.waitUntilLoggedIn();
        System.out.println("User is logged in successfully");

        // Click on The Samsung Galaxy S6 Card
        List<CardComponent> allCards = indexPage.getAllCards();
        Assert.assertEquals(allCards.size(), 9);

        CardComponent target = null;
        for (CardComponent card : allCards) {
            if (card.getCardProdTitle().trim().equals("Samsung galaxy s6")) {
                target = card;
                break;
            }
        }
        //Assert.assertNotNull("Product card 'Samsung galaxy s6' not found", target);
        Assert.assertNotNull(target);
        target.clickCardProd();

        String expectedUrl = "https://www.demoblaze.com/prod.html?idp_=1";
        String actualUrl = driver.getCurrentUrl();
        Assert.assertEquals(actualUrl, expectedUrl);

        // Verify For This Card Of Product the expected and Correct data
        String actualDetailsDesc = detailsCardPage.getDetailsCardDescription();
        String expectedDetailsDesc = "The Samsung Galaxy S6 is powered by 1.5GHz octa-core Samsung Exynos 7420 processor and it comes with 3GB of RAM. The phone packs 32GB of internal storage cannot be expanded.";
        Assert.assertEquals(actualDetailsDesc, expectedDetailsDesc);
    }

    @Test
    public void indexPageOpenTheSamsungGalaxyS6AndAddToCardBtnDisplayed() throws InterruptedException {
        // Log in to system
        navbarComponent.openLoginModal();

        System.out.println("Log-In Modal is opened successfully");

        logInComponent.enterLogInModelUsername("chaker");

        logInComponent.enterLogInModalPwd("Admin123!");

        logInComponent.clickSignInModalBtn();

        indexPage.waitUntilLoggedIn();
        System.out.println("User is logged in successfully");

        // Click on The Samsung Galaxy S6 Card
        List<CardComponent> allCards = indexPage.getAllCards();
        Assert.assertEquals(allCards.size(), 9);

        CardComponent target = null;
        for (CardComponent card : allCards) {
            if (card.getCardProdTitle().trim().equals("Samsung galaxy s6")) {
                target = card;
                break;
            }
        }
        //Assert.assertNotNull("Product card 'Samsung galaxy s6' not found", target);
        Assert.assertNotNull(target);
        target.clickCardProd();

        String expectedUrl = "https://www.demoblaze.com/prod.html?idp_=1";
        String actualUrl = driver.getCurrentUrl();
        Assert.assertEquals(actualUrl, expectedUrl);

        // Verify For This Card Of Product the expected and Correct data
        boolean addToCartDisplayed = detailsCardPage.addToCartBtnIsDisplayed();
        Assert.assertTrue(addToCartDisplayed);
    }

    @Test
    public void indexPageAddTheSamsungGalaxyS6CardAndCheckIfAdded() throws InterruptedException {
        // Log in to system
        navbarComponent.openLoginModal();

        System.out.println("Log-In Modal is opened successfully");

        logInComponent.enterLogInModelUsername("chaker");

        logInComponent.enterLogInModalPwd("Admin123!");

        logInComponent.clickSignInModalBtn();

        indexPage.waitUntilLoggedIn();
        System.out.println("User is logged in successfully");

        // Click on 'The Samsung Galaxy S6' Card
        List<CardComponent> allCards = indexPage.getAllCards();
        Assert.assertEquals(allCards.size(), 9);

        CardComponent target = null;
        for (CardComponent card : allCards) {
            if (card.getCardProdTitle().trim().equals("Samsung galaxy s6")) {
                target = card;
                break;
            }
        }
        //Assert.assertNotNull("Product card 'Samsung galaxy s6' not found", target);
        Assert.assertNotNull(target);
        target.clickCardProd();

        String expectedUrl = "https://www.demoblaze.com/prod.html?idp_=1";
        String actualUrl = driver.getCurrentUrl();
        Assert.assertEquals(actualUrl, expectedUrl);

        // Click on 'Add to cart' button
        detailsCardPage.clickOnAddToCartBtn();

        // Verify that this product is added
        Thread.sleep(2000);
        String actualAlertText = detailsCardPage.getAlertText();
        String expectedAlertText = "Product added.";
        Assert.assertEquals(actualAlertText, expectedAlertText);

        detailsCardPage.acceptAlert();
    }
}