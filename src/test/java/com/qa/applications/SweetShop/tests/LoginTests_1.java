package com.qa.applications.SweetShop.tests;

import com.qa.applications.SweetShop.base.BaseTest;
import com.qa.applications.SweetShop.categories.Type_Test_Functional;
import com.qa.applications.SweetShop.categories.Type_Test_Smoke;
import com.qa.applications.SweetShop.categories.Type_Test_UI;
import org.junit.Assert;
import org.junit.Before;
import org.junit.Test;
import org.junit.experimental.categories.Category;
import org.sweetshop.pages.LoginPage;

public class LoginTests_1 extends BaseTest {

    // Instances of pages objects
    LoginPage loginPage;

    // Initializing of pages objects
    @Before
    public void initPages() {
        loginPage = new LoginPage(driver);
    }

    // Methods of Testing
    @Test
    @Category(Type_Test_Smoke.class)
    public void openLoginPage() {
        loginPage.clickOnLoginLink();

        boolean isLoginUrl = loginPage.isExactUrl("https://sweetshop.vivrichards.co.uk/login");
        Assert.assertTrue(isLoginUrl);

        boolean isLoginTitle = loginPage.isExactTitle("Sweet Shop");
        Assert.assertTrue(isLoginTitle);
    }

    @Test
    @Category({Type_Test_UI.class, Type_Test_Functional.class})
    public void verifyLoginPageHeaderAndDescription() {
        loginPage.clickOnLoginLink();

        String actualLoginHeader = loginPage.getLoginHeader();
        String expectedLoginHeader = "Login";
        Assert.assertEquals(expectedLoginHeader, actualLoginHeader);

        String actualLoginDesc = loginPage.getLoginDescription();
        String expectedLoginDesc = "Please enter your email address and password in order to login to your account.";
        Assert.assertEquals(expectedLoginDesc, actualLoginDesc);
    }

    @Test
    @Category({Type_Test_UI.class, Type_Test_Functional.class})
    public void verifyEmailAddressAndPasswordPresent() {
        loginPage.clickOnLoginLink();

        boolean emailAddressFieldIsPresent = loginPage.emailAddressIsDisplayed();
        Assert.assertTrue(emailAddressFieldIsPresent);

        boolean pwdFieldIsPresent = loginPage.passwordIsDisplayed();
        Assert.assertTrue(pwdFieldIsPresent);
    }

    @Test
    @Category({Type_Test_UI.class, Type_Test_Functional.class})
    public void verifyLinksOfHeaderPresent() {
        loginPage.clickOnLoginLink();

        boolean allLinksInHeaderPresent = loginPage.SweetsLinkInHeaderDisplayed() && loginPage.AboutLinkInHeaderDisplayed() && loginPage.LoginLinkInHeaderDisplayed() && loginPage.BasketLinkInHeaderDisplayed();
        Assert.assertTrue(allLinksInHeaderPresent);
    }
}