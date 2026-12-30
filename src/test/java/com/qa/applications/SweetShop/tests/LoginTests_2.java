package com.qa.applications.SweetShop.tests;

import com.qa.applications.SweetShop.base.BaseTest;
import com.qa.applications.SweetShop.categories.Type_Test_Functional;
import com.qa.applications.SweetShop.categories.Type_Test_Positive;
import com.qa.applications.SweetShop.categories.Type_Test_Smoke;
import org.junit.Before;
import org.junit.Test;
import org.junit.experimental.categories.Category;
import org.sweetshop.pages.LoginPage;
import org.testng.Assert;


public class LoginTests_2 extends BaseTest {

    // Instances of pages objects
    LoginPage loginPage;

    // Initializing of pages objects
    @Before
    public void initPages() {
        loginPage = new LoginPage(driver);
    }

    // Methods of Testing //
    @Test
    @Category({Type_Test_Functional.class, Type_Test_Positive.class, Type_Test_Smoke.class})
    public void validLogin() {

        loginPage.clickOnLoginLink();

        loginPage.loginSystem("oneorder@sweetshop.local", "qwerty");

        boolean isUrlAfterLogin = loginPage.isExactUrl("https://sweetshop.vivrichards.co.uk/00efc23d-b605-4f31-b97b-6bb276de447e.html");
        Assert.assertTrue(isUrlAfterLogin);

        boolean isTitleAfterLogin = loginPage.isExactTitle("Sweet Shop");
        Assert.assertTrue(isTitleAfterLogin);

        System.out.println("User is logged in to the application successfully.");
    }
}
