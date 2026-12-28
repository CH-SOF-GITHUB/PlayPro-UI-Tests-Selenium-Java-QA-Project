package com.qa.applications.SweetShop.tests;

import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertTrue;

import com.qa.applications.SweetShop.base.BaseTest;
import org.junit.Before;
import org.junit.Test;
import org.sweetshop.pages.HomePage;

import java.time.Duration;

public class Exemple extends BaseTest {

    HomePage homePage;

    @Before
    public void initPages() {
        homePage = new HomePage(driver, Duration.ofSeconds(30));
    }

    @Test
    public void test1() {
        System.out.println("Sweet Shop Application is under testing ...");
        //assertEquals("Sweet Shop", driver.getTitle());
        assertEquals("Welcome to the sweet shop!", homePage.getWelcomeHeading());
        assertTrue(homePage.isBrowseSweetsLinkDisplayed());
    }

    @Test
    public void test2() {
        driver.get("https://www.google.com");
        System.out.println("Google Application is under testing ...");
    }
}
