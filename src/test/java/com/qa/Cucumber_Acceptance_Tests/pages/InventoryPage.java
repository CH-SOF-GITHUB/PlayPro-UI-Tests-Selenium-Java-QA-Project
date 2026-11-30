package com.qa.Cucumber_Acceptance_Tests.pages;

import java.time.Duration;
import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.support.ui.ExpectedConditions;
import org.openqa.selenium.support.ui.Select;
import org.openqa.selenium.support.ui.WebDriverWait;

public class InventoryPage {
    private static final By TITLE = By.className("title");
    private static final By PRODUCTS = By.className("inventory_item");
    private static final By SORT_SELECT = By.cssSelector("[data-test='product-sort-container']");
    private static final By PRODUCT_PRICES = By.className("inventory_item_price");
    private static final By PRODUCT_NAMES = By.className("inventory_item_name");

    private final WebDriverWait wait;

    public InventoryPage(WebDriver driver) {
        this.wait = new WebDriverWait(driver, Duration.ofSeconds(10));
    }

    public boolean isDisplayed() {
        return "Products".equals(wait.until(ExpectedConditions.visibilityOfElementLocated(TITLE)).getText())
                && !wait.until(ExpectedConditions.visibilityOfAllElementsLocatedBy(PRODUCTS)).isEmpty();
    }

    public int getProductCount() {
        return wait.until(ExpectedConditions.visibilityOfAllElementsLocatedBy(PRODUCTS)).size();
    }

    public void sortBy(String visibleText) {
        WebElement selectElement = wait.until(ExpectedConditions.elementToBeClickable(SORT_SELECT));
        new Select(selectElement).selectByVisibleText(visibleText);
        wait.until(ExpectedConditions.visibilityOfAllElementsLocatedBy(PRODUCT_PRICES));
    }

    public List<Double> getDisplayedPrices() {
        List<WebElement> priceElements = wait.until(ExpectedConditions.visibilityOfAllElementsLocatedBy(PRODUCT_PRICES));
        List<Double> prices = new ArrayList<>();
        for (WebElement priceElement : priceElements) {
            String rawPrice = priceElement.getText().replace("$", "").trim();
            prices.add(Double.parseDouble(rawPrice));
        }
        return prices;
    }

    public boolean arePricesSortedAscending() {
        List<Double> prices = getDisplayedPrices();
        List<Double> sortedPrices = new ArrayList<>(prices);
        Collections.sort(sortedPrices);
        return prices.equals(sortedPrices);
    }

    public boolean arePricesSortedDescending() {
        List<Double> prices = getDisplayedPrices();
        List<Double> sortedPrices = new ArrayList<>(prices);
        sortedPrices.sort(Collections.reverseOrder());
        return prices.equals(sortedPrices);
    }

    public List<String> getDisplayedNames() {
        List<WebElement> nameElements = wait.until(ExpectedConditions.visibilityOfAllElementsLocatedBy(PRODUCT_NAMES));
        List<String> names = new ArrayList<>();
        for (WebElement nameElement : nameElements) {
            names.add(nameElement.getText());
        }
        return names;
    }

    public boolean areNamesSortedAscending() {
        List<String> names = getDisplayedNames();
        List<String> sortedNames = new ArrayList<>(names);
        Collections.sort(sortedNames);
        return names.equals(sortedNames);
    }

    public boolean areNamesSortedDescending() {
        List<String> names = getDisplayedNames();
        List<String> sortedNames = new ArrayList<>(names);
        sortedNames.sort(Collections.reverseOrder());
        return names.equals(sortedNames);
    }

    public void openProductDetails(String productName) {
        wait.until(ExpectedConditions.visibilityOfAllElementsLocatedBy(PRODUCT_NAMES));
        By productLink = By.xpath("//div[contains(@class,'inventory_item_name') and normalize-space()='" + productName + "']");
        wait.until(ExpectedConditions.elementToBeClickable(productLink)).click();
        wait.until(ExpectedConditions.visibilityOfElementLocated(By.cssSelector("[data-test='inventory-item-name']")));
    }
}
