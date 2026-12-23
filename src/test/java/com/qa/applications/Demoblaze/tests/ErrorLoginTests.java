package com.qa.applications.Demoblaze.tests;

import com.qa.applications.Demoblaze.base.BaseTest;
import com.qa.applications.Demoblaze.pages.HomePage;
import com.qa.applications.Demoblaze.pages.IndexPage;
import com.qa.applications.Demoblaze.pages.components.LogInComponent;
import com.qa.applications.Demoblaze.pages.components.NavbarComponent;
import org.junit.Assert;
import org.junit.Before;
import org.junit.Test;

public class ErrorLoginTests extends BaseTest {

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
    public void loginWithEmptyPassword() throws InterruptedException {
        navbarComponent.openLoginModal();

        System.out.println("Log-In Modal is opened successfully");

        logInComponent.enterLogInModelUsername("");

        logInComponent.enterLogInModalPwd("Admin123!");

        logInComponent.clickSignInModalBtn();

        Thread.sleep(5000);

        boolean loginFormErrorMsg = logInComponent.getAlertText().equals("Please fill out Username and Password.");
        Assert.assertTrue(loginFormErrorMsg);

        System.out.println("Message `Please fill out Username and Password.` in Alert is displayed successfully");

        logInComponent.acceptAlert();
    }

    @Test
    public void loginWithEmptyUsername() throws InterruptedException {
        navbarComponent.openLoginModal();

        System.out.println("Log-In Modal is opened successfully");

        logInComponent.enterLogInModelUsername("chaker");

        logInComponent.enterLogInModalPwd("");

        logInComponent.clickSignInModalBtn();

        Thread.sleep(5000);

        boolean loginAlertErrorMsg = logInComponent.getAlertText().equals("Please fill out Username and Password.");
        Assert.assertTrue(loginAlertErrorMsg);

        System.out.println("Message `Please fill out Username and Password.` in Alert is displayed successfully");

        logInComponent.acceptAlert();
    }
}
