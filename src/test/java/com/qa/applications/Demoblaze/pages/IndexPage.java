package com.qa.applications.Demoblaze.pages;

import com.qa.applications.Demoblaze.base.BasePage;
import com.qa.applications.Demoblaze.pages.components.CardComponent;
import org.openqa.selenium.By;
import org.openqa.selenium.StaleElementReferenceException;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;

import java.time.Duration;
import java.util.ArrayList;
import java.util.List;
import java.util.NoSuchElementException;

import org.openqa.selenium.support.ui.ExpectedConditions;
import org.openqa.selenium.support.ui.WebDriverWait;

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

    /**
     * Attend que la grille produits soit (re)chargee apres une navigation.
     * Indispensable : les WebElement des CardComponent precedents deviennent stale.
     */
    public void waitForCardsCount(int expectedCount) {
        new WebDriverWait(driver, Duration.ofSeconds(10))
                .until(ExpectedConditions.numberOfElementsToBe(cards, expectedCount));
    }

    /**
     * Attend la fin du reload apres connexion (lien "Welcome chaker" visible).
     */
    public void waitUntilLoggedIn() {
        for (int i = 0; i < 20; i++) {                          // 20 x 500 ms = 10 s maximum
            try {
                String text = driver.findElement(By.id("nameofuser")).getText();
                if (text != null && text.contains("Welcome")) {
                    System.out.println("Demoblaze - Index page is loaded successfully...");
                    return;
                }
            } catch (StaleElementReferenceException | NoSuchElementException ignored) {
                // la barre est en cours de rechargement : on reessaie
            }
            try {
                Thread.sleep(500);
            } catch (InterruptedException e) {
                Thread.currentThread().interrupt();
                return;
            }
        }
        throw new IllegalStateException("User is not logged in after 10 seconds");
    }

    /**
     * Relit les cards a chaque appel : evite toute reference stale apres un back().
     */
    public CardComponent getCardByTitle(String title) {
        for (CardComponent card : getAllCards()) {
            String cardTitle = card.getCardProdTitle();
            if (cardTitle != null && title.equals(cardTitle.trim())) {
                return card;
            }
        }
        return null;
    }

    /**
     * Clique sur la carte du titre donne en relisant le DOM si un element devient stale.
     * Retourne false si le titre est introuvable apres les tentatives.
     */
    public boolean clickCardByTitle(String title) {
        for (int attempt = 0; attempt < 5; attempt++) {
            waitForCardsCount(9);
            CardComponent card = getCardByTitle(title);
            if (card == null) {
                return false;
            }
            try {
                card.clickCardProd();
                return true;
            } catch (StaleElementReferenceException e) {
                System.out.println("Carte `" + title + "` stale, relecture (essai " + (attempt + 1) + ")");
            }
        }
        return false;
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