package com.qa.applications.Demoblaze.tests;

import com.qa.applications.Demoblaze.base.BaseTest;
import com.qa.applications.Demoblaze.pages.components.NavbarComponent;
import org.junit.After;
import org.junit.Assert;
import org.junit.Test;

public class HomeTests extends BaseTest {

    @After
    public void info() {
        System.out.println("Test `" + methodName() + "` passed");
    }

    @Test
    public void homePageHasCorrectTitle() {
        String actualTitle = driver.getTitle();
        String expectedTitle = "STORE";
        Assert.assertEquals(expectedTitle, actualTitle);
    }

    @Test
    public void homePageHasCorrectUrl() {
        String actualUrl = driver.getCurrentUrl();
        String expectedUrl = "https://www.demoblaze.com/";
        Assert.assertEquals(expectedUrl, actualUrl);
    }
}
