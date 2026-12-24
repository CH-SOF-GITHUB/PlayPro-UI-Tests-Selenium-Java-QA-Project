package com.qa.applications.Demoblaze.pages;

import com.qa.applications.Demoblaze.base.BasePage;
import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.support.ui.ExpectedConditions;
import org.openqa.selenium.support.ui.WebDriverWait;

import java.time.Duration;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import java.util.NoSuchElementException;
import java.util.Objects;

public class CartPage extends BasePage {

    // Locateurs statiques uniquement (aucun findElement ici !)
    private static final By cartPageTitle = By.cssSelector("#page-wrapper .row h2");
    private static final By cartPageTotal = By.cssSelector("#page-wrapper .row .col-lg-1 h2");
    private static final By cartProductSuccess = By.cssSelector("#tbodyid tr.success");
    private static final By cartProductPrice = By.cssSelector("td:nth-child(3)");
    private static final By cartProductTitle = By.cssSelector("td:nth-child(2)");
    private static final By cartTotalAmount = By.cssSelector("#totalp");

    private static final By placeOrderBtn = By.xpath("//button[text()='Place Order']");
    private static final By orderModal = By.id("orderModal");
    private static final By orderModalCoseBtn = By.cssSelector("#orderModal .modal-footer button.btn-secondary");
    private static final By orderModalPurchaseBtn = By.xpath("//button[text='Purchase']");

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

    public List<WebElement> allProductsInCart() {
        try {
            return driver.findElements(cartProductSuccess);
        } catch (NoSuchElementException e) {
            e.fillInStackTrace();
            return null;
        }
    }

    /*public void waitForCartItemsCount(int expectedCount) {
        new WebDriverWait(driver, Duration.ofSeconds(10))
                .until(ExpectedConditions.numberOfElementsToBe(cartProductSuccess, expectedCount));
    }*/

   /* public void waitForCartItemsCountAtLeast(int expectedCount) {
        new WebDriverWait(driver, Duration.ofSeconds(10))
                .until(ExpectedConditions.numberOfElementsToBeMoreThan(cartProductSuccess, expectedCount - 1));
    }*/

    /**
     * Attend que les produits attendus soient affiches et que le chargement asynchrone
     * du panier soit termine (nombre de lignes et total stables sur deux sondages).
     */
    /*public void waitForCartLoaded(String... expectedTitles) {
        final int[] lastRows = {-1};
        final String[] lastTotal = {null};
        new WebDriverWait(driver, Duration.ofSeconds(20))
                .pollingEvery(Duration.ofMillis(300))
                .until(d -> {
                    List<String> titles = getCartProductTitles();
                    if (!titles.containsAll(Arrays.asList(expectedTitles))) {
                        return false;
                    }
                    int rows = titles.size();
                    String total = text(cartTotalAmount);
                    if (rows != lastRows[0] || !Objects.equals(total, lastTotal[0])) {
                        lastRows[0] = rows;
                        lastTotal[0] = total;
                        return false;
                    }
                    return true;
                });
    }*/

    public List<String> getCartProductTitles() {
        List<String> titles = new ArrayList<>();
        for (WebElement row : allProductsInCart()) {
            titles.add(text(row, cartProductTitle));
        }
        return titles;
    }

    public List<String> getCartProductPrices() {
        List<String> prices = new ArrayList<>();
        for (WebElement row : allProductsInCart()) {
            prices.add(text(row, cartProductPrice));
        }
        return prices;
    }

    public String getCartTotalAmount() {
        return text(cartTotalAmount);
    }

    public void clickPlaceOrderBtn() {
        click(placeOrderBtn);
    }

    public String getAttributeOrderModal() {
        return attribute(orderModal, "style");
    }

    public void clickOrderModalCloseBtn() {
        click(orderModalCoseBtn);
    }

    public void clickOrderModalPurchaseBtn() {
        click(orderModalPurchaseBtn);
    }

}
