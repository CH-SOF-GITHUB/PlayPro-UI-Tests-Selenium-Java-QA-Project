package com.qa.applications.Demoblaze.pages;

import com.qa.applications.Demoblaze.base.BasePage;
import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;

public class IndexPage extends BasePage {

    // Locateurs des élèments nécessaires
    private static final By WELCOME_USERNAME = By.partialLinkText("Welcome chaker");
    private static final By LOGOUT_LINK = By.partialLinkText("Log out");


    public IndexPage(WebDriver driver) {
        super(driver);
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
