package com.qa.applications.Demoblaze.tests;

import com.qa.applications.Demoblaze.base.BaseTest;
import com.qa.applications.Demoblaze.pages.CartPage;
import com.qa.applications.Demoblaze.pages.DetailsCardPage;
import com.qa.applications.Demoblaze.pages.IndexPage;
import com.qa.applications.Demoblaze.pages.components.LogInComponent;
import com.qa.applications.Demoblaze.pages.components.NavbarComponent;
import org.junit.Before;
import org.junit.Test;
import org.testng.Assert;

public class CardTests extends BaseTest {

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
    public void openCartPage() {
        navbarComponent.openCart();

        String actualUrl = "https://www.demoblaze.com/cart.html";
        String expectedUrl = driver.getCurrentUrl();
        Assert.assertEquals(expectedUrl, actualUrl);
    }

    @Test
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

        Thread.sleep(10000);

        // Verify the Header body of Table cart data
        String expectedTableTitle = cartPage.getCartTableTitle();
        String actualTableTitle = "Products";
        Assert.assertEquals(expectedTableTitle, actualTableTitle);

        String expectedTableTotal = cartPage.getCartTableTotal();
        String actualTableTotal = "Total";
        Assert.assertEquals(expectedTableTotal, actualTableTotal);
    }
}
