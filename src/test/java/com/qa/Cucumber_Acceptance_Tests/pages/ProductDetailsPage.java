package com.qa.Cucumber_Acceptance_Tests.pages;

import java.time.Duration;

import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.support.ui.ExpectedConditions;
import org.openqa.selenium.support.ui.WebDriverWait;

public class ProductDetailsPage {
    private static final By NAME = By.cssSelector("[data-test='inventory-item-name']");
    private static final By BACK_BUTTON = By.cssSelector("[data-test='back-to-products']");

    private final WebDriverWait wait;

    public ProductDetailsPage(WebDriver driver) {
        this.wait = new WebDriverWait(driver, Duration.ofSeconds(10));
    }

    public boolean isDisplayed() {
        return wait.until(ExpectedConditions.visibilityOfElementLocated(BACK_BUTTON)).isDisplayed()
                && wait.until(ExpectedConditions.visibilityOfElementLocated(NAME)).isDisplayed();
    }

    public String getProductName() {
        return wait.until(ExpectedConditions.visibilityOfElementLocated(NAME)).getText();
    }
}
