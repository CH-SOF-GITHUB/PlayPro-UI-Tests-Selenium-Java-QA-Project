package com.qa.applications.Demoblaze.pages.components;

import com.qa.applications.Demoblaze.base.BasePage;
import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;

public class LogInComponent extends BasePage {
    // Define the locators of log in component
    //private static final By LOGIN_MODAL = By.cssSelector("#logInModal[style*='display: block']");
    private static final By LOGIN_MODAL = By.id("logInModal");
    private static final By LOGIN_MODAL_USERNAME = By.cssSelector(".form-group #loginusername");
    private static final By LOGIN_MODAL_PASSWORD = By.cssSelector(".form-group #loginpassword");
    private static final By LOGIN_MODAL_SIGN_BTN = By.cssSelector("button[onclick='logIn()']");
    private static final By LOGIN_MODAL_CLOSE_BTN = By.xpath("//div[@id='logInModal']//div[@class='modal-footer']//button[text()='Close']");

    public LogInComponent(WebDriver driver) {
        super(driver);
    }

    // Define the methods of the component
    public String getLogInModalAttribute() {
        return attribute(LOGIN_MODAL, "style");
    }

    public boolean isLoginModalClosed() {
        for (int i = 0; i < 10; i++) {                       // 10 x 500 ms = 5 s maximum
            String style = getLogInModalAttribute();         // votre methode existante
            if (style != null && style.contains("display: none")) {
                return true;
            }
            try {
                Thread.sleep(500);
            } catch (InterruptedException e) {
                Thread.currentThread().interrupt();
                return false;
            }
        }
        return false;
    }

    public void clickSignInModalBtn() {
        click(LOGIN_MODAL_SIGN_BTN);
    }

    public void clickCloseLogInModal() {
        click(LOGIN_MODAL_CLOSE_BTN);
    }

    public void enterLogInModelUsername(String text) {
        fill(LOGIN_MODAL_USERNAME, text);
    }

    public void enterLogInModalPwd(String text) {
        fill(LOGIN_MODAL_PASSWORD, text);
    }
}
