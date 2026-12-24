package com.qa.applications.Demoblaze.pages;

import com.qa.applications.Demoblaze.base.BasePage;
import com.qa.applications.Demoblaze.pages.components.CardComponent;
import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;

import java.util.ArrayList;
import java.util.List;

public class IndexPage extends BasePage {

    // Locateurs des élèments nécessaires
    private static final By WELCOME_USERNAME = By.partialLinkText("Welcome chaker");
    private static final By LOGOUT_LINK = By.partialLinkText("Log out");

    // Une racine de carte par element trouve dans la grille.
    private static final By cards = By.cssSelector("#tbodyid .card");

    public IndexPage(WebDriver driver) {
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

    // Méthodes de classes page object
    public boolean WelcomeUserIsDisplayed() {
        return isDisplay(WELCOME_USERNAME, "Welcome chaker");
    }

    public boolean LogoutLinkIsDisplayed() {
        return isDisplay(LOGOUT_LINK, "Log out Link");
    }

    public void clickLogoutLink() {
        click(LOGOUT_LINK);
    }
}