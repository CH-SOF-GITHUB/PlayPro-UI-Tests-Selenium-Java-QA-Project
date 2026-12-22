package com.qa.applications.Demoblaze.pages.components;

import com.qa.applications.Demoblaze.base.BasePage;
import org.aspectj.org.eclipse.jdt.internal.compiler.parser.Parser;
import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;

/**
 * UN seul element "carte produit" de la grille Demoblaze.
 *
 * <p>Le WebElement passe au constructeur est la racine {@code <div class="card h-100">}.
 * Les locateurs sont donc relatifs a CETTE carte : chaque CardComponent lit sa propre
 * carte, jamais la premiere du document. HomePage crée une liste de ces objets.</p>
 */
public class CardComponent extends BasePage {

    // Locateurs relatifs a la racine de la carte (un seul card).
    private static final By cardProdImage = By.cssSelector("a img.card-img-top");
    private static final By cardProdTitle = By.cssSelector(".card-block .card-title a");
    private static final By cardProdPrice = By.cssSelector(".card-block h5");
    private static final By cardProdDesc = By.cssSelector(".card-block p#article");

    private final WebElement card;

    public CardComponent(WebDriver driver, WebElement card) {
        super(driver);
        this.card = card;
    }

    /* ---------- Methods of the single card component ---------- */

    public String getCardProdTitle() {
        return text(card, cardProdTitle);
    }

    public String getCardProdPrice() {
        return text(card, cardProdPrice);
    }

    public String getCardProdDesc() {
        return text(card, cardProdDesc);
    }

    public String getCardProdImageSrc() {
        return attribute(card, cardProdImage, "src");
    }

    public int getCardProdId() {
        String href =  attribute(card, cardProdTitle, "href");
        String index =  href.substring(href.lastIndexOf("=") + 1);
        System.out.println("Id Of Product : `" + Integer.parseInt(index) + "` is getting");
        return Integer.parseInt(index);
    }

    public boolean isDisplayed() {
        return isDisplay(card, "Card Of Product");
    }

    public void clickCardProd() {
        click(card, cardProdTitle);
    }
}