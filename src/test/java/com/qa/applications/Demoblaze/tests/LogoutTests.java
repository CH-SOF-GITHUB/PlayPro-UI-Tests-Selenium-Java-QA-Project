package com.qa.applications.Demoblaze.tests;

import com.qa.applications.Demoblaze.base.BaseTest;
import com.qa.applications.Demoblaze.base.TestInfo;
import com.qa.applications.Demoblaze.pages.IndexPage;
import com.qa.applications.Demoblaze.pages.components.LogInComponent;
import com.qa.applications.Demoblaze.pages.components.NavbarComponent;
import org.junit.Assert;
import org.junit.Before;
import org.junit.Test;

public class LogoutTests extends BaseTest {

    /**
     * Instances of pages objects
     */
    LogInComponent logInComponent;
    IndexPage indexPage;
    NavbarComponent navbarComponent;

    /**
     * Les composants sont crees apres le @Before de BaseTest, quand le driver existe.
     */
    @Before
    public void initComponents() {
        logInComponent = new LogInComponent(driver);
        indexPage = new IndexPage(driver);
        navbarComponent = new NavbarComponent(driver);
    }

    /**
     * Les Méthodes de tests
     */
    @TestInfo(
            description = "Vérifie la déconnexion depuis la navbar",
            steps = "1. Se connecter | 2. Cliquer Log out | 3. Vérifier les liens Log in / Sign up"
    )
    @Test
    public void simpleLogoutFromSystem() throws InterruptedException {
        // Log in to system
        navbarComponent.openLoginModal();

        System.out.println("Log-In Modal is opened successfully");

        logInComponent.enterLogInModelUsername("chaker");

        logInComponent.enterLogInModalPwd("Admin123!");

        logInComponent.clickSignInModalBtn();

        indexPage.waitUntilLoggedIn();
        System.out.println("User is logged in successfully");

        // Log out from the system
        indexPage.LogoutLinkIsDisplayed();

        indexPage.WelcomeUserIsDisplayed();

        indexPage.clickLogoutLink();

        navbarComponent.logInLinkIsDisplayed();

        navbarComponent.signUpLinkIsDisplayed();
    }

    @Test
    @TestInfo(
            description = "Vérifie que la déconnexion redirige vers l'URL de l'index",
            steps = "1. Se connecter | 2. Vérifier Logout et Welcome chaker | 3. Cliquer Log out | 4. Vérifier les liens Log in / Sign up | 5. Vérifier que l'URL courante est https://www.demoblaze.com/index.html"
    )
    public void logoutAndNavigateToCorrectURL() throws InterruptedException {
        // Log in to system
        navbarComponent.openLoginModal();

        System.out.println("Log-In Modal is opened successfully");

        logInComponent.enterLogInModelUsername("chaker");

        logInComponent.enterLogInModalPwd("Admin123!");

        logInComponent.clickSignInModalBtn();

        indexPage.waitUntilLoggedIn();
        System.out.println("User is logged in successfully");

        // Log out from the system
        indexPage.LogoutLinkIsDisplayed();

        indexPage.WelcomeUserIsDisplayed();

        indexPage.clickLogoutLink();

        navbarComponent.logInLinkIsDisplayed();

        navbarComponent.signUpLinkIsDisplayed();

        // Should access to index URL after Logout
        String expectedURL = "https://www.demoblaze.com/index.html";
        String actualURL = driver.getCurrentUrl();
        Assert.assertNotNull(actualURL);
        boolean isLogoutUrl = actualURL.equals(expectedURL);
        Assert.assertTrue(isLogoutUrl);
    }
}