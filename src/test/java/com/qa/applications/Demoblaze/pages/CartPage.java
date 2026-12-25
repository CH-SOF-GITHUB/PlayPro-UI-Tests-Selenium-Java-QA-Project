package com.qa.applications.Demoblaze.pages;

import com.qa.applications.Demoblaze.base.BasePage;
import org.junit.Test;
import org.openqa.selenium.By;
import org.openqa.selenium.StaleElementReferenceException;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.support.ui.ExpectedConditions;
import org.openqa.selenium.support.ui.WebDriverWait;

import java.time.Duration;
import java.util.*;

import static org.apache.commons.lang3.ThreadUtils.sleepQuietly;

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
    //private static final By orderModalPurchaseBtn = By.xpath("//button[text='Purchase']");

    // Fields of place order form
    private static final By nameField = By.id("name");
    private static final By countryField = By.id("country");
    private static final By cityField = By.id("city");
    private static final By creditCardField = By.id("card");
    private static final By monthField = By.id("month");
    private static final By yearField = By.id("year");
    private static final By purchaseBtn = By.cssSelector("button[onclick='purchaseOrder()']");
    // private static final By closeBnt

    // Popup - sweet alert purchase order
    private static final By sweetAlertMessage = By.cssSelector(".sweet-alert h2");

    private static final By sweetAlertDetails = By.cssSelector(".sweet-alert p.lead");

    private static final By sweetAlertOkBtn = By.cssSelector(".confirm.btn.btn-lg.btn-primary");
    private static final By sweetAlertCancelBtn = By.cssSelector(".cancel.btn.btn-lg.btn-default");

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
        click(purchaseBtn);
    }

    public void fillNameField(String text) {
        fill(nameField, text);
    }

    public void fillCountryField(String text) {
        fill(countryField, text);
    }

    public void fillCityField(String text) {
        fill(cityField, text);
    }

    public void fillCreditCardField(String text) {
        fill(creditCardField, text);
    }

    public void fillMonthField(String text) {
        fill(monthField, text);
    }

    public void fillYearField(String text) {
        fill(yearField, text);
    }

    public String getSweetAlertMessage() {
        return text(sweetAlertMessage);
    }

    /**
     * Lit une ligne du bloc de details de l'alerte de confirmation de commande
     * (Id, Amount, Card Number, Name, Date) et renvoie sa valeur.
     * Le site affiche ces cinq informations dans un seul paragraphe, une par ligne,
     * sous la forme "Libelle: valeur".
     *
     * @return la valeur de la ligne, sans espaces autour
     * @throws NoSuchElementException si le libelle est absent du bloc (le texte lu est indique dans le message)
     */
    public Map<String, String> sweetAlertDetails() {
        Map<String, String> fields = new LinkedHashMap<>();
        for (String line : text(sweetAlertDetails).split("\\R")) {   // un seul appel a text()
            int separator = line.indexOf(':');
            if (separator > 0) {
                fields.put(line.substring(0, separator).trim(), line.substring(separator + 1).trim());
            }
        }
        return fields;
    }

    /**
     * Attend le chargement de base de la page Cart (URL cart.html, tableau et lien "Welcome" visibles).
     * À utiliser lorsque le panier est vide ou sans attente spécifique d'articles.
     */
    public void waitUntilCartPageLoad() throws InterruptedException {
        long timeoutMs = 3_000L;
        long deadline = System.currentTimeMillis() + timeoutMs;

        while (System.currentTimeMillis() < deadline) {
            try {
                String url = driver.getCurrentUrl();
                boolean urlOk = url != null && url.contains("cart.html");
                boolean placeOrderVisible = !driver.findElements(By.cssSelector("button[data-target='#orderModal']")).isEmpty()
                        && driver.findElement(By.cssSelector("button[data-target='#orderModal']")).isDisplayed();

                if (urlOk && placeOrderVisible) {
                    return;
                }
            } catch (StaleElementReferenceException | NoSuchElementException ignored) {
                // DOM en cours de mise à jour
            }
            Thread.sleep(250);
        }

        throw new IllegalStateException(
                "Cart page is not loaded properly after " + (timeoutMs / 1000) + " seconds"
        );
    }

    /**
     * Surcharge : attend le chargement de la page Cart ET l'affichage du nombre d'articles attendus.
     */
    public void waitUntilCartPageLoad(int expectedItemsCount) throws InterruptedException {
        waitUntilCartPageLoad();

        if (expectedItemsCount <= 0) {
            return;
        }

        for (int i = 0; i < 20; i++) { // 20 x 500 ms = 10 s maximum
            try {
                int currentItems = driver.findElements(By.cssSelector("#tbodyid tr.success")).size();
                if (currentItems >= expectedItemsCount) {
                    System.out.println("Demoblaze - " + currentItems + " cart item(s) loaded successfully...");
                    return;
                }
            } catch (StaleElementReferenceException ignored) {
                // Le tableau AJAX est en cours de mise à jour : on réessaie
            }

            try {
                Thread.sleep(500);
            } catch (InterruptedException e) {
                Thread.currentThread().interrupt();
                throw new IllegalStateException("Interrupted while waiting for cart items", e);
            }
        }
        throw new IllegalStateException("Expected " + expectedItemsCount + " items in cart, but they did not load after 10 seconds");
    }
}
