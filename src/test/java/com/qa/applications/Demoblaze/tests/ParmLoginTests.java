package com.qa.applications.Demoblaze.tests;

import com.qa.applications.Demoblaze.base.BaseTest;
import com.qa.applications.Demoblaze.pages.HomePage;
import com.qa.applications.Demoblaze.pages.IndexPage;
import com.qa.applications.Demoblaze.pages.components.LogInComponent;
import com.qa.applications.Demoblaze.pages.components.NavbarComponent;
import org.junit.Before;
import org.junit.Test;
import org.junit.runner.RunWith;
import org.junit.runners.Parameterized;
import org.junit.runners.Parameterized.Parameter;
import org.junit.runners.Parameterized.Parameters;
import org.testng.Assert;

import java.util.Arrays;
import java.util.Collection;

@RunWith(Parameterized.class)
public class ParmLoginTests extends BaseTest {

    @Parameter(0)
    public String username;

    @Parameter(1)
    public String password;

    /**
     * Données du jeu de parametrés : une ligne = une execution de LoginValid().
     */
    @Parameters(name = "{index}: username={0}, password={1}")
    public static Collection<Object[]> loginData() {
        return Arrays.asList(new Object[][] {
                { "chaker", "Admin123!" },
                { "chaker ben said", "Azerty123!" }
        });
    }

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
    public void LoginValid() throws InterruptedException {
        navbarComponent.openLoginModal();

        System.out.println("Log-In Modal is opened successfully");

        logInComponent.enterLogInModelUsername(username);

        logInComponent.enterLogInModalPwd(password);

        logInComponent.clickSignInModalBtn();

        indexPage.waitUntilLoggedIn();
        System.out.println("User is logged in successfully");

        String expectedUrl = "https://www.demoblaze.com/";
        String actualUrl = driver.getCurrentUrl();
        Assert.assertEquals(actualUrl, expectedUrl);

        boolean welcome = indexPage.WelcomeUserIsDisplayed();
        Assert.assertTrue(welcome);

        boolean logout = indexPage.LogoutLinkIsDisplayed();
        Assert.assertTrue(logout);
    }
}
