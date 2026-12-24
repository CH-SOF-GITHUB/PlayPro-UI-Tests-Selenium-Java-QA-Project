package com.qa.applications.Demoblaze.pages;

import com.qa.applications.Demoblaze.base.BasePage;
import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.support.ui.ExpectedConditions;
import org.openqa.selenium.support.ui.WebDriverWait;
import java.time.Duration;

public class DetailsCardPage extends BasePage {

    // The locators of each details card page
    private static final By detailsCardTitle = By.cssSelector(".row #tbodyid h2");
    private static final By detailsCardPrice = By.cssSelector(".row #tbodyid .price-container");
    private static final By detailsCardDescription = By.cssSelector(".row #tbodyid #myTabContent #more-information p");
    private static final By detailsAddToCartBtn = By.partialLinkText("Add to cart");

    public DetailsCardPage(WebDriver driver) {
        super(driver);
    }

    public String getDetailsTitle() {
        return text(detailsCardTitle);
    }

    public String getDetailsPrice() {
        return text(detailsCardPrice);
    }

    public String getDetailsCardDescription() {
        return text(detailsCardDescription);
    }

    public void clickOnAddToCartBtn() {
        click(detailsAddToCartBtn);
    }

    public boolean addToCartBtnIsDisplayed() {
        return isDisplay(detailsAddToCartBtn, "Details - Add to cart button");
    }

    public void waitForAddToCartBtn() {
        new WebDriverWait(driver, Duration.ofSeconds(10))
                .until(ExpectedConditions.elementToBeClickable(detailsAddToCartBtn));
    }
}