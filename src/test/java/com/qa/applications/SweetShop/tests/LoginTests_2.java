package com.qa.applications.SweetShop.tests;

import com.qa.applications.SweetShop.base.BaseTest;
import com.qa.applications.SweetShop.categories.Type_Test_Functional;
import com.qa.applications.SweetShop.categories.Type_Test_Positive;
import com.qa.applications.SweetShop.categories.Type_Test_Smoke;
import com.qa.applications.SweetShop.categories.Type_Test_UI;
import org.junit.Assert;
import org.junit.Before;
import org.junit.Test;
import org.junit.experimental.categories.Category;
import org.sweetshop.pages.AccountPage;
import org.sweetshop.pages.LoginPage;


public class LoginTests_2 extends BaseTest {

    // Instances of pages objects
    LoginPage loginPage;
    AccountPage accountPage;

    // Initializing of pages objects
    @Before
    public void initPages() {
        loginPage = new LoginPage(driver);
        accountPage = new AccountPage(driver);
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

    @Test
    @Category({Type_Test_Functional.class, Type_Test_UI.class})
    public void verifyAccountPageHeaderAndWelcomeDetails() {
        loginPage.clickOnLoginLink();

        loginPage.loginSystem("oneorder@sweetshop.local", "qwerty");

        String actualAccountPageHeading = accountPage.getAccountPageHeading();
        String expectedAccountPageHeading = "Your Account";
        Assert.assertEquals(expectedAccountPageHeading, actualAccountPageHeading);

        String actualAccountPageWelcomeMsg = accountPage.getAccountPageWelcomeMessage();
        String expectedAccountPageWelcomeMsg = "Welcome back One Order Customer. You are viewing the account for oneorder@sweetshop.local";
        Assert.assertEquals(expectedAccountPageWelcomeMsg, actualAccountPageWelcomeMsg);

        String actualAccountPageGreeting = accountPage.getAccountPageGreeting();
        String expectedAccountPageGreeting = "One Order Customer";
        Assert.assertEquals(expectedAccountPageGreeting, actualAccountPageGreeting);

        String actualAccountPageEmail = accountPage.getAccountPageEmail();
        String expectedAccountPageEmail = "oneorder@sweetshop.local";
        Assert.assertEquals(expectedAccountPageEmail, actualAccountPageEmail);
    }

    @Test
    public void verifyAccountPagePreviousOrdersDetails() {
        loginPage.clickOnLoginLink();

        loginPage.loginSystem("oneorder@sweetshop.local", "qwerty");

        boolean isUrlAfterLogin = loginPage.isExactUrl("https://sweetshop.vivrichards.co.uk/00efc23d-b605-4f31-b97b-6bb276de447e.html");
        Assert.assertTrue(isUrlAfterLogin);

        System.out.println("User is logged in to the application successfully.");

        accountPage.scrollToTransactions();

        String actualPrevOrderNumber = accountPage.getPreviousOrderNumber();
        String expectedPrevOrderNumber = "#1277";
        Assert.assertEquals(expectedPrevOrderNumber, actualPrevOrderNumber);

        String actualPrevOrderDate = accountPage.getPreviousOrderDate();
        String expectedPrevOrderDate = "22nd Mar 2026";
        Assert.assertEquals(expectedPrevOrderDate, actualPrevOrderDate);

        String actualPrevOrderDesc = accountPage.getPreviousOrderDescription();
        String expectedPrevOrderDesc = "Sherbet Straws x 4\n" + "Jazzies x 2";
        Assert.assertEquals(expectedPrevOrderDesc, actualPrevOrderDesc);

        double actualPrevOrderTotal = Double.parseDouble(accountPage.getPreviousOrderTotal());
        double expectedPrevOrderTotal = 5.10;
        boolean isSameOrderTotal = actualPrevOrderTotal == expectedPrevOrderTotal;
        Assert.assertTrue(isSameOrderTotal);
    }
}