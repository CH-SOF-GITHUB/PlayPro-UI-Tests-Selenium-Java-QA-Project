package com.qa.applications.Demoblaze.base;

import org.openqa.selenium.*;
import org.openqa.selenium.support.ui.ExpectedConditions;
import org.openqa.selenium.support.ui.WebDriverWait;

import java.time.Duration;
import java.util.Collections;
import java.util.List;

public class BasePage {
    // Méthodes communes Selenium (clics, saisies, attentes explicites, alertes JS)

    protected WebDriver driver;

    public BasePage(WebDriver driver) {
        this.driver = driver;
    }

    protected void click(By locator) {
        try {
            WebElement element = driver.findElement(locator);
            String label = element.getText();   // lu AVANT le clic : une alerte JS peut s'ouvrir aussitot
            element.click();
            System.out.println("`" + label + "` is clicked successfully.");
        } catch (NoSuchElementException e) {
            e.fillInStackTrace();
        }
    }

    protected void fill(By locator, String text) {
        try {
            WebElement element = driver.findElement(locator);
            element.clear();
            element.sendKeys(text);
            System.out.println("` " + text + " ` InputBox is entered successfully.");
        } catch (NoSuchElementException e) {
            e.fillInStackTrace();
        }
    }

    protected String text(By locator) {
        try {
            WebElement element = driver.findElement(locator);
            System.out.println("Text `" + element.getText() + "` is getting");
            return element.getText();
        } catch (NoSuchElementException e) {
            e.fillInStackTrace();
            return null;
        }
    }

    protected String attribute(By locator, String attribute) {
        try {
            WebElement element = driver.findElement(locator);
            String value = element.getAttribute(attribute);
            System.out.println("Attribute `" + value + "` is getting");
            return value;
        } catch (NoSuchElementException e) {
            e.fillInStackTrace();
            return null;
        }
    }

    protected boolean isDisplay(Object element, String label) {
        try {
            if (element instanceof WebElement webElement) {
                System.out.println("Element `" + label + "` is displayed");
                return webElement.isDisplayed();
            }
            if (element instanceof By locator) {
                System.out.println("Element `" + label + "` is displayed");
                return driver.findElement(locator).isDisplayed();
            }
            return false;
        } catch (NoSuchElementException | StaleElementReferenceException e) {
            e.fillInStackTrace();
            return false;
        }
    }

    /**
     * Alert Methods
     **/
    protected boolean alertIsPresent() {
        try {
            driver.switchTo().alert();
            return true;
        } catch (Exception e) {
            e.fillInStackTrace();
            return false;
        }
    }

    public String getAlertText() {
        try {
            return driver.switchTo().alert().getText();
        } catch (NoAlertPresentException e) {
            e.fillInStackTrace();
            return e.getMessage();
        }
    }

    public void acceptAlert() {
        try {
            driver.switchTo().alert().accept();
        } catch (NoAlertPresentException e) {
            e.fillInStackTrace();
        }
    }

    /**
     * Attend l'ouverture de l'alerte JS (ex. "Product added." apres un ajout au panier).
     */
    public String waitForAlertText() {
        new WebDriverWait(driver, Duration.ofSeconds(10))
                .until(ExpectedConditions.alertIsPresent());
        return getAlertText();
    }

    /**
     * Attend jusqu'à 10 secondes qu'une alerte JavaScript soit présente à l'écran.
     */
    public Alert waitUntilAlertIsPresent() {
        for (int i = 0; i < 20; i++) { // 20 x 500 ms = 10 s maximum
            try {
                return driver.switchTo().alert();
            } catch (NoAlertPresentException e) {
                // L'alerte n'est pas encore apparue : on réessaie
            }

            try {
                Thread.sleep(500);
            } catch (InterruptedException e) {
                Thread.currentThread().interrupt();
                throw new IllegalStateException("Interrupted while waiting for alert", e);
            }
        }
        throw new IllegalStateException("No alert present after 10 seconds");
    }

    /**
     * browser methods
     **/
    public void forwardPage() {
        try {
            driver.navigate().forward();
            System.out.println("Pressing the browser’s forward button ! ");
        } catch (Exception e) {
            e.fillInStackTrace();
        }
    }

    public void backPage() {
        try {
            driver.navigate().back();
            System.out.println("Pressing the browser’s back button ! ");
        } catch (Exception e) {
            e.fillInStackTrace();
        }
    }

    /**
     * Retourne TOUS les elements correspondant au locateur.
     * Utilise par les pages pour construire des collections de composants
     * (une carte produit = un CardComponent).
     */
    public List<WebElement> getAllElements(By locator) {
        try {
            List<WebElement> elements = driver.findElements(locator);
            System.out.println("Elements `" + locator + "` found: " + elements.size());
            return elements;
        } catch (NoSuchElementException e) {
            e.fillInStackTrace();
            return Collections.emptyList();
        }
    }

    /* ---------- Helpers appliques a un element deja localise ---------- */

    /**
     * Lecture du texte dans le contexte d'un element donne (ex. : une seule carte).
     */
    protected String text(WebElement root, By locator) {
        try {
            String value = root.findElement(locator).getText();
            System.out.println("Text `" + value + "` is getting");
            return value;
        } catch (NoSuchElementException e) {
            e.fillInStackTrace();
            return null;
        }
    }

    /**
     * Lecture d'un attribut dans le contexte d'un element donne.
     */
    protected String attribute(WebElement root, By locator, String attribute) {
        try {
            String value = root.findElement(locator).getAttribute(attribute);
            System.out.println("Attribute `" + value + "` is getting");
            return value;
        } catch (NoSuchElementException e) {
            e.fillInStackTrace();
            return null;
        }
    }

    protected void click(WebElement root, By locator) {
        try {
            WebElement element = root.findElement(locator);   // leve NoSuchElementException si absent
            String label = element.getText();                 // lu AVANT le clic
            element.click();
            System.out.println("`" + label + "` is clicked successfully.");
        } catch (NoSuchElementException e) {
            e.fillInStackTrace();
        }
    }
}
