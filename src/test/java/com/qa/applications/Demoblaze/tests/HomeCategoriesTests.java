package com.qa.applications.Demoblaze.tests;

import com.qa.applications.Demoblaze.base.BaseTest;
import com.qa.applications.Demoblaze.pages.HomePage;
import com.qa.applications.Demoblaze.pages.components.CardComponent;
import org.json.simple.JSONArray;
import org.json.simple.JSONObject;
import org.junit.Assert;
import org.junit.Before;
import org.junit.Ignore;
import org.junit.Test;

import java.util.List;

public class HomeCategoriesTests extends BaseTest {


    /**
     * Instances of pages objects
     */
    HomePage homePage;

    /**
     * Les composants sont crees apres le @Before de BaseTest, quand le driver existe.
     */
    @Before
    public void initComponents() {
        homePage = new HomePage(driver);
    }

    /**
     * Donnees produit lues depuis demoblaze_products.json.
     */
    private JSONObject demoblaze_phones = loadJsonFile3();
    private JSONObject demoblaze_laptops = loadJsonFile4();
    private JSONObject demoblaze_monitors = loadJsonFile5();

    /**
     * Les Méthodes de tests
     */

    @Ignore("Bug #123 en cours de correction")
    public void exampleOfTestIgnored() {
        System.out.println("Test Failed");
    }

    @Test
    public void homePage_CategoriesPhones() throws InterruptedException {
        Thread.sleep(3000);

        List<CardComponent> allCards = homePage.getAllCards();
        Assert.assertEquals(9, allCards.size());

        homePage.clickCategoriesPhones();

        Thread.sleep(3000);

        allCards = homePage.getAllCards();
        Assert.assertEquals(7, allCards.size());

        JSONArray expectedJsonProducts = (JSONArray) demoblaze_phones.get("products");

        for (int i = 0; i < expectedJsonProducts.size(); i++) {
            JSONObject jsonProduct = (JSONObject) expectedJsonProducts.get(i);
            String productJsonTitle = (String) jsonProduct.get("title");
            String productJsonPrice = (String) jsonProduct.get("price");
            String productJsonDesc = (String) jsonProduct.get("description");
            String prodJsonImage = "https://www.demoblaze.com/" + (String) jsonProduct.get("imageSrc");
            //java.lang.ClassCastException: class java.lang.Long cannot be cast to class java.lang.String
            // (java.lang.Long and java.lang.String are in module java.base of loader 'bootstrap')
            // Correction AI
            int prodId = ((Number) jsonProduct.get("id")).intValue();

            String actualCardTitle = allCards.get(i).getCardProdTitle();
            String actualCardPrice = allCards.get(i).getCardProdPrice();
            String actualCardDesc = allCards.get(i).getCardProdDesc();
            String actualCardImage = allCards.get(i).getCardProdImageSrc();
            int actualCardId = allCards.get(i).getCardProdId();

            Assert.assertEquals(productJsonTitle, actualCardTitle);
            Assert.assertEquals(productJsonPrice, actualCardPrice);
            Assert.assertEquals(productJsonDesc, actualCardDesc);
            Assert.assertEquals(prodJsonImage, actualCardImage);
            Assert.assertEquals(prodId, actualCardId);
        }
    }

    @Test
    public void homePage_CategoriesLaptops() throws InterruptedException {
        Thread.sleep(3000);

        List<CardComponent> allCards = homePage.getAllCards();
        Assert.assertEquals(9, allCards.size());

        homePage.clickCategoriesLaptops();

        Thread.sleep(3000);

        allCards = homePage.getAllCards();
        Assert.assertEquals(6, allCards.size());

        JSONArray expectedJsonProducts = (JSONArray) demoblaze_laptops.get("products");

        for (int i = 0; i < expectedJsonProducts.size(); i++) {
            JSONObject jsonProduct = (JSONObject) expectedJsonProducts.get(i);
            String productJsonTitle = (String) jsonProduct.get("title");
            String productJsonPrice = (String) jsonProduct.get("price");
            String productJsonDesc = (String) jsonProduct.get("description");
            String prodJsonImage = "https://www.demoblaze.com/" + (String) jsonProduct.get("imageSrc");
            //java.lang.ClassCastException: class java.lang.Long cannot be cast to class java.lang.String
            // (java.lang.Long and java.lang.String are in module java.base of loader 'bootstrap')
            // Correction AI
            int prodId = ((Number) jsonProduct.get("id")).intValue();

            String actualCardTitle = allCards.get(i).getCardProdTitle();
            String actualCardPrice = allCards.get(i).getCardProdPrice();
            String actualCardDesc = allCards.get(i).getCardProdDesc();
            String actualCardImage = allCards.get(i).getCardProdImageSrc();
            int actualCardId = allCards.get(i).getCardProdId();

            Assert.assertEquals(productJsonTitle, actualCardTitle);
            Assert.assertEquals(productJsonPrice, actualCardPrice);
            Assert.assertEquals(productJsonDesc, actualCardDesc);
            Assert.assertEquals(prodJsonImage, actualCardImage);
            Assert.assertEquals(prodId, actualCardId);
        }
    }

    @Test
    public void homePage_CategoriesMonitors() throws InterruptedException {
        Thread.sleep(3000);

        List<CardComponent> allCards = homePage.getAllCards();
        Assert.assertEquals(9, allCards.size());

        homePage.clickCategoriesMonitors();

        Thread.sleep(3000);

        allCards = homePage.getAllCards();
        Assert.assertEquals(2, allCards.size());

        JSONArray expectedJsonProducts = (JSONArray) demoblaze_monitors.get("products");

        for (int i = 0; i < expectedJsonProducts.size(); i++) {
            JSONObject jsonProduct = (JSONObject) expectedJsonProducts.get(i);
            String productJsonTitle = (String) jsonProduct.get("title");
            String productJsonPrice = (String) jsonProduct.get("price");
            String productJsonDesc = (String) jsonProduct.get("description");
            String prodJsonImage = "https://www.demoblaze.com/" + (String) jsonProduct.get("imageSrc");
            //java.lang.ClassCastException: class java.lang.Long cannot be cast to class java.lang.String
            // (java.lang.Long and java.lang.String are in module java.base of loader 'bootstrap')
            // Correction AI
            int prodId = ((Number) jsonProduct.get("id")).intValue();

            String actualCardTitle = allCards.get(i).getCardProdTitle();
            String actualCardPrice = allCards.get(i).getCardProdPrice();
            String actualCardDesc = allCards.get(i).getCardProdDesc();
            String actualCardImage = allCards.get(i).getCardProdImageSrc();
            int actualCardId = allCards.get(i).getCardProdId();

            Assert.assertEquals(productJsonTitle, actualCardTitle);
            Assert.assertEquals(productJsonPrice, actualCardPrice);
            Assert.assertEquals(productJsonDesc, actualCardDesc);
            Assert.assertEquals(prodJsonImage, actualCardImage);
            Assert.assertEquals(prodId, actualCardId);
        }
    }
}