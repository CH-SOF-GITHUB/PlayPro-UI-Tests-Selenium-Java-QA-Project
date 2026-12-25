package com.qa.applications.Demoblaze.tests;

import com.qa.applications.Demoblaze.base.BaseTest;
import com.qa.applications.Demoblaze.pages.CartPage;
import com.qa.applications.Demoblaze.pages.HomePage;
import com.qa.applications.Demoblaze.pages.components.*;
import org.json.simple.JSONArray;
import org.json.simple.JSONObject;
import org.junit.Assert;
import org.junit.Before;
import org.junit.Test;

import javax.annotation.Priority;
import java.util.List;

public class HomeTests extends BaseTest {

    private NavbarComponent navbarComponent;
    private ContactComponent contactComponent;
    private AboutUsComponent aboutUsComponent;
    private LogInComponent logInComponent;
    private SignUpComponent signUpComponent;
    private CarouselComponent carouselComponent;
    private HomePage homePage;
    private CartPage cartPage;

    /**
     * Donnees produit lues depuis demoblaze_products.json.
     */
    private JSONObject demoblaze_products = loadJsonFile();
    private JSONObject demoblaze_products_next = loadJsonFile2();

    /**
     * Les composants sont crees apres le @Before de BaseTest, quand le driver existe.
     */
    @Before
    public void initComponents() {
        navbarComponent = new NavbarComponent(driver);
        contactComponent = new ContactComponent(driver);
        aboutUsComponent = new AboutUsComponent(driver);
        logInComponent = new LogInComponent(driver);
        signUpComponent = new SignUpComponent(driver);
        carouselComponent = new CarouselComponent(driver);
        homePage = new HomePage(driver);
        cartPage = new CartPage(driver);
    }

    @Test
    public void homePageHasCorrectTitle() {
        String actualTitle = driver.getTitle();
        String expectedTitle = "STORE";
        Assert.assertEquals(expectedTitle, actualTitle);
    }

    @Test
    public void homePageHasCorrectUrl() {
        String actualUrl = driver.getCurrentUrl();
        String expectedUrl = "https://www.demoblaze.com/";
        Assert.assertEquals(expectedUrl, actualUrl);
    }

    @Test
    public void homePageContactModalIsOpened() throws InterruptedException {
        navbarComponent.openContact();

        Thread.sleep(2000);

        String actualBodyClassAttribute = navbarComponent.getBodyModalClassAttribute();
        String actualBodyStyleAttribute = navbarComponent.getBodyModalStyleAttribute();
        String actualContactModalStyleAttribute = contactComponent.getModalContactAttribute();

        String expectedBodyClassAttribute = "modal-open";
        String expectedBodyStyleAttribute = "padding-right: 15px;";
        String expectedContactModalStyleAttribute = "display: block;";

        Assert.assertEquals(expectedBodyClassAttribute, actualBodyClassAttribute);
        Assert.assertEquals(expectedBodyStyleAttribute, actualBodyStyleAttribute);
        Assert.assertEquals(expectedContactModalStyleAttribute, actualContactModalStyleAttribute);
    }

    @Test
    public void homePageAboutUsModalIsOpened() throws InterruptedException {
        navbarComponent.openAboutUs();

        Thread.sleep(2000);

        String actualBodyClassAttribute = navbarComponent.getBodyModalClassAttribute();
        String actualBodyStyleAttribute = navbarComponent.getBodyModalStyleAttribute();
        String actualAboutUsModalStyleAttribute = aboutUsComponent.getAboutUsModalAttribute();

        String expectedBodyClassAttribute = "modal-open";
        String expectedBodyStyleAttribute = "padding-right: 15px;";
        String expectedAboutUsModalStyleAttribute = "display: block;";

        Assert.assertEquals(expectedBodyClassAttribute, actualBodyClassAttribute);
        Assert.assertEquals(expectedBodyStyleAttribute, actualBodyStyleAttribute);
        Assert.assertEquals(expectedAboutUsModalStyleAttribute, actualAboutUsModalStyleAttribute);
    }

    @Test
    public void homePageCartPageIsOpened() throws InterruptedException {
        navbarComponent.openCart();
        cartPage.waitUntilCartPageLoad();

        String actualTitle = driver.getTitle();
        String expectedTitle = "STORE";

        String actualUrl = driver.getCurrentUrl();
        String expectedUrl = "https://www.demoblaze.com/cart.html";

        Assert.assertEquals(expectedTitle, actualTitle);
        Assert.assertEquals(expectedUrl, actualUrl);
    }

    @Test
    public void homePageLogInModalIsOpened() throws InterruptedException {
        navbarComponent.openLoginModal();

        Thread.sleep(2000);

        String actualBodyClassAttribute = navbarComponent.getBodyModalClassAttribute();
        String actualBodyStyleAttribute = navbarComponent.getBodyModalStyleAttribute();
        String actualLogInModalStyleAttribute = logInComponent.getLogInModalAttribute();
        String expectedBodyClassAttribute = "modal-open";
        String expectedBodyStyleAttribute = "padding-right: 15px;";
        String expectedLogInModalStyleAttribute = "display: block;";

        Assert.assertEquals(expectedBodyClassAttribute, actualBodyClassAttribute);
        Assert.assertEquals(expectedBodyStyleAttribute, actualBodyStyleAttribute);
        Assert.assertEquals(expectedLogInModalStyleAttribute, actualLogInModalStyleAttribute);
    }

    @Test
    public void homePageSignUpModalIsOpened() throws InterruptedException {
        navbarComponent.openSignUpModal();

        Thread.sleep(2000);

        String actualBodyClassAttribute = navbarComponent.getBodyModalClassAttribute();
        String actualBodyStyleAttribute = navbarComponent.getBodyModalStyleAttribute();
        String actualSignUpModalStyleAttribute = signUpComponent.getSignUpModalAttribute();

        String expectedBodyClassAttribute = "modal-open";
        String expectedBodyStyleAttribute = "padding-right: 15px;";
        String expectedSignUpModalStyleAttribute = "display: block;";

        Assert.assertEquals(expectedBodyClassAttribute, actualBodyClassAttribute);
        Assert.assertEquals(expectedBodyStyleAttribute, actualBodyStyleAttribute);
        Assert.assertEquals(expectedSignUpModalStyleAttribute, actualSignUpModalStyleAttribute);
    }

    @Test
    public void homePageCarouselNextNavigationWorks() throws InterruptedException {
        String actualImageActivePosition = carouselComponent.getActiveSlideImageAlt();
        String actualImageActiveSource = carouselComponent.getActiveSlideImageSrc();

        String expectedImageActivePosition = "First slide";
        String expectedImageActiveSource = "https://www.demoblaze.com/Samsung1.jpg";

        Assert.assertEquals(expectedImageActivePosition, actualImageActivePosition);
        Assert.assertEquals(expectedImageActiveSource, actualImageActiveSource);

        carouselComponent.clickOnCarouselNext();

        Thread.sleep(2000);

        actualImageActivePosition = carouselComponent.getActiveSlideImageAlt();
        actualImageActiveSource = carouselComponent.getActiveSlideImageSrc();

        expectedImageActivePosition = "Second slide";
        expectedImageActiveSource = "https://www.demoblaze.com/nexus1.jpg";

        Assert.assertEquals(expectedImageActivePosition, actualImageActivePosition);
        Assert.assertEquals(expectedImageActiveSource, actualImageActiveSource);
    }

    @Test
    public void homePageCarouselPrevNavigationWorks() throws InterruptedException {
        String actualImageActivePosition = carouselComponent.getActiveSlideImageAlt();
        String actualImageActiveSource = carouselComponent.getActiveSlideImageSrc();

        String expectedImageActivePosition = "First slide";
        String expectedImageActiveSource = "https://www.demoblaze.com/Samsung1.jpg";

        Assert.assertEquals(expectedImageActivePosition, actualImageActivePosition);
        Assert.assertEquals(expectedImageActiveSource, actualImageActiveSource);

        carouselComponent.clickCarouselPrev();

        Thread.sleep(2000);

        actualImageActivePosition = carouselComponent.getActiveSlideImageAlt();
        actualImageActiveSource = carouselComponent.getActiveSlideImageSrc();

        expectedImageActivePosition = "Third slide";
        expectedImageActiveSource = "https://www.demoblaze.com/iphone1.jpg";

        Assert.assertEquals(expectedImageActivePosition, actualImageActivePosition);
        Assert.assertEquals(expectedImageActiveSource, actualImageActiveSource);
    }

    /**
     * Verify every product card is displayed on the home page.
     * HomePage.getAllCards() retourne une liste de CardComponent (un seul card par objet).
     */
    @Test
    public void homePageAllCardsAreDisplayed() {
        List<CardComponent> allCards = homePage.getAllCards();

        Assert.assertFalse("No product cards found on the home page", allCards.isEmpty());
        for (CardComponent card : allCards) {
            Assert.assertTrue("Product card is not displayed", card.isDisplayed());
            Assert.assertFalse("Product card title is empty", card.getCardProdTitle().isEmpty());
        }

        System.out.println("Cards displayed: " + allCards.size());
    }

    @Test
    public void homePageAllCardsAreDisplayedByPagination() throws InterruptedException {
        List<CardComponent> allCards = homePage.getAllCards();

        Assert.assertFalse("No product cards found on the home page", allCards.isEmpty());
        Assert.assertEquals(9, allCards.size());
        System.out.println("Cards displayed: " + allCards.size());

        homePage.clickOnNextPagination();

        Thread.sleep(2000);

        // Correction AI: La pagination reconstruit la grille : la liste précèdente est un instantane, on la relit.
        allCards = homePage.getAllCards();
        Assert.assertFalse("No product cards found on the home page", allCards.isEmpty());
        Assert.assertEquals(6, allCards.size());
        System.out.println("Cards displayed: " + allCards.size());
    }

    @Test
    public void homePageHasJsonCardsData() {
        JSONArray expectedJsonProducts = (JSONArray) demoblaze_products.get("products");

        System.out.println("Demoblaze - Home Page - Products : " + expectedJsonProducts);

        for (int i = 0; i < expectedJsonProducts.size(); i++) {

            JSONObject productJson = (JSONObject) expectedJsonProducts.get(i);

            System.out.println("Product " + (i + 1) + " - Title : " + (String) productJson.get("title"));
            System.out.println("Product " + (i + 1) + " - Price : " + (String) productJson.get("price"));
        }
    }

    @Test
    public void homePageEachCardHasCorrespondingData() {

        List<CardComponent> allCards = homePage.getAllCards();

        JSONArray expectedJsonProducts = (JSONArray) demoblaze_products.get("products");

        Assert.assertEquals(9, allCards.size());

        for (int i = 0; i < expectedJsonProducts.size(); i++) {
            JSONObject productJson = (JSONObject) expectedJsonProducts.get(i);

            String productJsonTitle = (String) productJson.get("title");
            String productJsonPrice = (String) productJson.get("price");
            String productJsonDesc = (String) productJson.get("description");
            String prodJsonImage = "https://www.demoblaze.com/" + (String) productJson.get("imageSrc");

            String actualCardTitle = allCards.get(i).getCardProdTitle();
            String actualCardPrice = allCards.get(i).getCardProdPrice();
            String actualCardDesc = allCards.get(i).getCardProdDesc();
            String actualCardImage = allCards.get(i).getCardProdImageSrc();

            Assert.assertEquals(productJsonTitle, actualCardTitle);
            Assert.assertEquals(productJsonPrice, actualCardPrice);
            Assert.assertEquals(productJsonDesc, actualCardDesc);
            Assert.assertEquals(prodJsonImage, actualCardImage);
        }
    }

    @Test
    public void homePageEachCardHasCorrespondingDataNext() throws InterruptedException {
        Thread.sleep(3000);

        homePage.clickOnNextPagination();

        Thread.sleep(2000);

        List<CardComponent> allCards = homePage.getAllCards();

        JSONArray expectedJsonProductsNext = (JSONArray) demoblaze_products_next.get("products");

        Assert.assertEquals(6, allCards.size());

        for (int i = 0; i < expectedJsonProductsNext.size(); i++) {
            JSONObject productJson = (JSONObject) expectedJsonProductsNext.get(i);

            String productJsonTitle = (String) productJson.get("title");
            String productJsonPrice = (String) productJson.get("price");
            String productJsonDesc = (String) productJson.get("description");
            String prodJsonImage = "https://www.demoblaze.com/" + (String) productJson.get("imageSrc");

            String actualCardTitle = allCards.get(i).getCardProdTitle();
            String actualCardPrice = allCards.get(i).getCardProdPrice();
            String actualCardDesc = allCards.get(i).getCardProdDesc();
            String actualCardImage = allCards.get(i).getCardProdImageSrc();

            Assert.assertEquals(productJsonTitle, actualCardTitle);
            Assert.assertEquals(productJsonPrice, actualCardPrice);
            Assert.assertEquals(productJsonDesc, actualCardDesc);
            Assert.assertEquals(prodJsonImage, actualCardImage);
        }
    }

    @Test
    public void homePageCardNavigationWorks() {
        List<CardComponent> allCards = homePage.getAllCards();
        Assert.assertEquals(9, allCards.size());

        CardComponent target = null;
        for (CardComponent card : allCards) {
            if (card.getCardProdTitle().trim().equals("Samsung galaxy s6")) {
                target = card;
                break;
            }
        }
        Assert.assertNotNull("Product card 'Samsung galaxy s6' not found", target);
        target.clickCardProd();

        String expectedUrl = "https://www.demoblaze.com/prod.html?idp_=1";
        String actualUrl = driver.getCurrentUrl();

        Assert.assertEquals(expectedUrl, actualUrl);
    }
}