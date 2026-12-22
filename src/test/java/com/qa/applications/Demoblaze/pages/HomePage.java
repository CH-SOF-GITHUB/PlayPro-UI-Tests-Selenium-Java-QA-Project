package com.qa.applications.Demoblaze.pages;

import com.qa.applications.Demoblaze.base.BasePage;
import com.qa.applications.Demoblaze.pages.components.CardComponent;
import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;

import java.util.ArrayList;
import java.util.List;

/**
 * Page d'accueil Demoblaze : carrousel, categories (Phones, Laptops, Monitors) et grille produits.
 */
public class HomePage extends BasePage {

    // Une racine de carte par element trouve dans la grille.
    private static final By cards = By.cssSelector("#tbodyid .card");
    private static final By NextBtnPagination = By.cssSelector(".pagination #next2");
    private static final By PrevBtnPagination = By.cssSelector(".pagination #prev2");

    private static final By Categories_Phones = By.partialLinkText("Phones");
    private static final By Categories_Laptops = By.partialLinkText("Laptops");
    private static final By Categories_Monitors = By.partialLinkText("Monitors");

    public HomePage(WebDriver driver) {
        super(driver);
    }

    /**
     * Seule et unique methode qui definit TOUS les cards de la home page.
     * BasePage.getAllElements() fournit les racines, chacune est enveloppee
     * dans un CardComponent (= un single card) appele depuis cette classe.
     */
    public List<CardComponent> getAllCards() {
        List<CardComponent> allCards = new ArrayList<>();
        for (WebElement cardElement : getAllElements(cards)) {
            allCards.add(new CardComponent(driver, cardElement));
        }
        return allCards;
    }

    public void clickOnNextPagination() {
        click(NextBtnPagination);
    }

    public void clickOnPrevPagination() {
        click(PrevBtnPagination);
    }

    public void clickCategoriesPhones() {
        click(Categories_Phones);
    }

    public void clickCategoriesLaptops() {
        click(Categories_Laptops);
    }

    public void clickCategoriesMonitors() {
        click(Categories_Monitors);
    }
}
