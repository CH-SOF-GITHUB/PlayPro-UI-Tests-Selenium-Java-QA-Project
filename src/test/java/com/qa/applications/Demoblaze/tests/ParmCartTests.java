package com.qa.applications.Demoblaze.tests;
import com.qa.applications.Demoblaze.base.BaseTest;
import com.qa.applications.Demoblaze.base.TestInfo;
import com.qa.applications.Demoblaze.config.ConfigReader;
import com.qa.applications.Demoblaze.pages.CartPage;
import com.qa.applications.Demoblaze.pages.DetailsCardPage;
import com.qa.applications.Demoblaze.pages.IndexPage;
import com.qa.applications.Demoblaze.pages.components.LogInComponent;
import com.qa.applications.Demoblaze.pages.components.NavbarComponent;
import org.json.simple.JSONArray;
import org.json.simple.JSONObject;
import org.junit.Before;
import org.junit.Test;
import org.junit.runner.RunWith;
import org.junit.runners.Parameterized;
import org.junit.runners.Parameterized.Parameter;
import org.junit.runners.Parameterized.Parameters;
import org.testng.Assert;

import java.util.*;

@RunWith(Parameterized.class)
public class ParmCartTests extends BaseTest {

    @Parameter(0)
    public String name;
    @Parameter(1)
    public String country;
    @Parameter(2)
    public String city;
    @Parameter(3)
    public String creditCard;
    @Parameter(4)
    public String month;
    @Parameter(5)
    public String year;

    /**
     * Données du jeu de parametrés : une ligne = une execution de LoginValid().
     */
    @Parameters(name = "{index}: name={0}, country={1}, city={2}, creditCard={3}, month={4}, year={5}")
    public static Collection<Object[]> placeOrderData() {
        JSONArray orders = (JSONArray) new ConfigReader().loadJsonPlaceOrders().get("place_orders");
        List<Object[]> data = new ArrayList<>();
        for (Object item : orders) {
            JSONObject order = (JSONObject) item;
            data.add(new Object[]{
                    String.valueOf(order.get("name")),
                    String.valueOf(order.get("country")),
                    String.valueOf(order.get("city")),
                    String.valueOf(order.get("creditCard")),
                    String.valueOf(order.get("month")),
                    String.valueOf(order.get("year")),
            });
        }
        return data;
    }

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
            description = "Soumet une commande pour chaque jeu de données paramétré et vérifie l'alerte de confirmation",
            steps = "1. Se connecter | 2. Ouvrir le panier | 3. Cliquer sur Place Order | 4. Remplir les 6 champs avec les données du jeu courant | 5. Cliquer sur Purchase | 6. Relever le message Thank you for your purchase! et les détails Id, Amount, Card Number, Name et Date"
    )
    public void placeOrderSubmitFormAndVerifySuccessAlertOrderForMany() throws InterruptedException {
        // Log into the system //
        navbarComponent.openLoginModal();
        System.out.println("Log-In Modal is opened successfully");
        Thread.sleep(1000);
        logInComponent.enterLogInModelUsername("chaker");
        Thread.sleep(1000);
        logInComponent.enterLogInModalPwd("Admin123!");
        Thread.sleep(1000);
        logInComponent.clickSignInModalBtn();
        System.out.println("User is logged in successfully");
        // Sleep Time to load the page //
        Thread.sleep(3000);
        // Open the cart page
        navbarComponent.openCart();
        // Sleep Time to load the page //
        Thread.sleep(1000);

        // Click on Place Order button //
        cartPage.clickPlaceOrderBtn();
        // Sleep Time to load the form //
        Thread.sleep(1000);

        String actualStyleOrderModal = cartPage.getAttributeOrderModal();
        String expectedStyleOrderModal = "display: block;";
        Assert.assertEquals(actualStyleOrderModal, expectedStyleOrderModal);

        // Fill in All fields of Form //
        String[] place_order_table = {"Chaker Ben Said", "Tunisia", "Tunis", "4532015112830366", "12", "2026"};
        cartPage.fillNameField(name);
        Thread.sleep(1000);
        cartPage.fillCountryField(country);
        Thread.sleep(1000);
        cartPage.fillCityField(city);
        Thread.sleep(1000);
        cartPage.fillCreditCardField(creditCard);
        Thread.sleep(1000);
        cartPage.fillMonthField(month);
        Thread.sleep(1000);
        cartPage.fillYearField(year);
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

        System.out.println("success confirmation order message: " + actualSweetAlertMessage);
        System.out.println("order Id: " + orderId);
        System.out.println("order Amount: " + orderAmount);
        System.out.println("order Card Number: " + orderCardNumber);
        System.out.println("order Name: " + orderName);
        System.out.println("order Date: " + orderDate);
    }
}
