package com.qa.applications.SweetShop.tests;

import com.qa.applications.SweetShop.base.BaseTest;
import org.junit.Before;
import org.junit.Test;
import org.sweetshop.pages.LoginPage;
import org.testng.Assert;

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
    public void openLoginPage() {
        loginPage.clickOnLoginLink();

        boolean isLoginUrl = loginPage.isExactUrl("https://sweetshop.vivrichards.co.uk/login");
        Assert.assertTrue(isLoginUrl);

        boolean isLoginTitle = loginPage.isExactTitle("Sweet Shopp");
        Assert.assertTrue(isLoginTitle);
    }
}
