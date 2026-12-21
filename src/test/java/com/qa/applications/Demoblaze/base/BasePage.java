package com.qa.applications.Demoblaze.base;

import org.openqa.selenium.*;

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
            element.click();
            System.out.println("`" + element.getText() + "` is clicked successfully.");
        } catch (NoSuchElementException e) {
            e.fillInStackTrace();
        }
    }

    protected void fill(By locator, String text) {
        try {
            WebElement element = driver.findElement(locator);
            element.clear();
            element.sendKeys(text);
            System.out.println("` " + text + " `box is entered successfully.");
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
                System.out.println("Element `"+label+"` is displayed");
                return webElement.isDisplayed();
            }
            if (element instanceof By locator) {
                System.out.println("Element `"+label+"` is displayed");
                return driver.findElement(locator).isDisplayed();
            }
            return false;
        } catch (NoSuchElementException | StaleElementReferenceException e) {
            e.fillInStackTrace();
            return false;
        }
    }

    /*protected boolean isDisplay(Object element) {
        try {
            boolean exist = false;
            if(element instanceof WebElement) {
                 exist = element.isDisplayed();
            }
            if(element instanceof By) {
                exist = driver.findElement(element).isDisplayed();
            }
            System.out.println("Element : `" + "` is displayed");
            return exist;
        } catch (NoSuchElementException e) {
            e.fillInStackTrace();
            return false;
        }
    }*/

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

    /** Lecture du texte dans le contexte d'un element donne (ex. : une seule carte). */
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

    /** Lecture d'un attribut dans le contexte d'un element donne. */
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
}
