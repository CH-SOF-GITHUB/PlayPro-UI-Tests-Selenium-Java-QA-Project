package com.qa.applications.Demoblaze.base;

import org.openqa.selenium.By;
import org.openqa.selenium.NoSuchElementException;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;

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
            System.out.println("` " + element.getText() + " `is clicked successfully.");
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

    protected String getText(By locator) {
        try {
            WebElement element = driver.findElement(locator);
            System.out.println("Text `" + element.getText() + " ` is getting");
            return element.getText();
        } catch (NoSuchElementException e) {
            e.fillInStackTrace();
            return null;
        }
    }
}
