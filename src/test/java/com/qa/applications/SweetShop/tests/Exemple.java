package com.qa.applications.SweetShop.tests;

import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertTrue;

import com.qa.applications.SweetShop.base.BaseTest;
import org.junit.Test;

public class Exemple extends BaseTest {

    @Test
    public void test1() {
        System.out.println("Sweet Shop Application is under testing ...");
        assertEquals("Sweet Shop", driver.getTitle());
        assertEquals("Welcome to the sweet shop!", homePage.getWelcomeHeading());
        assertTrue(homePage.isBrowseSweetsLinkDisplayed());
    }
}
