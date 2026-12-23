package com.qa.applications.Demoblaze.tests;

import com.qa.applications.Demoblaze.base.BaseTest;
import com.qa.applications.Demoblaze.pages.HomePage;
import com.qa.applications.Demoblaze.pages.IndexPage;
import com.qa.applications.Demoblaze.pages.components.LogInComponent;
import com.qa.applications.Demoblaze.pages.components.NavbarComponent;
import org.junit.Before;
import org.junit.Test;
import org.testng.Assert;

public class LoginTests extends BaseTest {

    /**
     * Instances of pages objects
     */
    LogInComponent logInComponent;
    HomePage homePage;
    NavbarComponent navbarComponent;
    IndexPage indexPage;

    /**
     * Les composants sont crees apres le @Before de BaseTest, quand le driver existe.
     */
    @Before
    public void initComponents() {
        logInComponent = new LogInComponent(driver);
        homePage = new HomePage(driver);
        navbarComponent = new NavbarComponent(driver);
        indexPage = new IndexPage(driver);
    }

    /**
     * Les Méthodes de tests
     */
    @Test
    public void openLoginFormToConnect() {
        navbarComponent.openLoginModal();

        boolean isOpen = logInComponent.getLogInModalAttribute().equals("display: block;");
        Assert.assertTrue(isOpen);

        System.out.println("Log-In Modal is opened successfully");
    }

    @Test
    public void closeLoginForm() throws InterruptedException {
        navbarComponent.openLoginModal();

        Thread.sleep(2000);

        logInComponent.clickCloseLogInModal();

        boolean isClosed = logInComponent.isLoginModalClosed();
        Assert.assertTrue(isClosed);

        System.out.println("Log-In Modal is closed successfully");
    }

    @Test
    public void FillLoginFormToConnect() {
        navbarComponent.openLoginModal();

        System.out.println("Log-In Modal is opened successfully");

        logInComponent.enterLogInModelUsername("chaker");

        logInComponent.enterLogInModalPwd("Admin123!");
    }

    @Test
    public void LoginValid() throws InterruptedException {
        navbarComponent.openLoginModal();

        System.out.println("Log-In Modal is opened successfully");

        logInComponent.enterLogInModelUsername("chaker");

        logInComponent.enterLogInModalPwd("Admin123!");

        logInComponent.clickSignInModalBtn();

        Thread.sleep(5000);

        String expectedUrl = "https://www.demoblaze.com/";
        String actualUrl = driver.getCurrentUrl();
        Assert.assertEquals(actualUrl, expectedUrl);

        boolean welcome = indexPage.WelcomeUserIsDisplayed();
        Assert.assertTrue(welcome);

        boolean logout = indexPage.LogoutLinkIsDisplayed();
        Assert.assertTrue(logout);
    }

}