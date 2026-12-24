package com.qa.applications.Demoblaze.pages;

import com.qa.applications.Demoblaze.base.BasePage;
import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;

public class CartPage extends BasePage {

    // Define the locators of cart page
    private final static By cartPageTitle = By.cssSelector("#page-wrapper .row h2");
    private final static By cartPageTotal = By.cssSelector("#page-wrapper .row .col-lg-1 h2");

    public CartPage(WebDriver driver) {
        super(driver);
    }

    // Define the methods of current page
    public String getCartTableTitle() {
        return text(cartPageTitle);
    }

    public String getCartTableTotal() {
        return text(cartPageTotal);
    }
}
