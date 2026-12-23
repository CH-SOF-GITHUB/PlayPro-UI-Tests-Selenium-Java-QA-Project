package com.qa.applications.Demoblaze.pages.components;

import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import com.qa.applications.Demoblaze.base.BasePage;

/**
 * Composant de la barre de navigation Demoblaze :
 * Home, Contact, About us, Cart, Log in, Log out, Sign up et categories.
 *
 * <p>Les attentes sont gerees par l'attente implicite configuree dans BaseTest.</p>
 */
public class NavbarComponent extends BasePage {

    // Define locators of navbar component
    private static final By BRAND_HOME = By.cssSelector("nav a.navbar-brand");
    private static final By HOME_LINK = By.cssSelector("nav ul.navbar-nav a.nav-link[href='index.html']");
    private static final By CONTACT_LINK = By.cssSelector("nav a.nav-link[data-target='#exampleModal']");
    private static final By ABOUT_US_LINK = By.cssSelector("nav a.nav-link[data-target='#videoModal']");
    private static final By CART_LINK = By.id("cartur");
    private static final By LOGIN_LINK = By.id("login2");
    private static final By SIGNUP_LINK = By.id("signin2");

    private static final By BODY_MODAL = By.className("modal-open");

    public NavbarComponent(WebDriver driver) {
        super(driver);
    }

    /* ---------- Navigation ---------- */

    public void openHome() {
        click(HOME_LINK);
    }

    public void openContact() {
        click(CONTACT_LINK);
    }

    public void openAboutUs() {
        click(ABOUT_US_LINK);
    }

    public void openCart() {
        driver.findElement(CART_LINK).click();
    }

    /* ---------- Authentification ---------- */
    public void openLoginModal() {
        click(LOGIN_LINK);
    }

    public void openSignUpModal() {
        click(SIGNUP_LINK);
    }

    public void getTitleOfNavbar() {
        text(BRAND_HOME);
    }

    public String getBodyModalClassAttribute() {
        return attribute(BODY_MODAL, "class");
    }

    public String getBodyModalStyleAttribute() {
        return attribute(BODY_MODAL, "style");
    }

    public boolean logInLinkIsDisplayed() {
        return isDisplay(LOGIN_LINK, "Log in Link in NavBar");
    }

    public boolean signUpLinkIsDisplayed() {
        return isDisplay(SIGNUP_LINK, "Sign up Link in NavBar");
    }
}
