package com.qa.applications.Demoblaze.pages.components;

import com.qa.applications.Demoblaze.base.BasePage;
import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;

public class LogInComponent extends BasePage {
    // Define the locators of log in component
    private static final By LOGIN_MODAL = By.cssSelector("#logInModal[style*='display: block']");
    private static final By LOGIN_MODAL_USERNAME = By.cssSelector(".form-group #loginusername");
    private static final By LOGIN_MODAL_PASSWORD = By.cssSelector(".form-group #loginpassword");
    private static final By LOGIN_MODAL_SIGN_BTN = By.cssSelector("button[onclick='logIn()']");
    private static final By LOGIN_MODAL_CLOSE_BTN = By.cssSelector("button[onclick='Close()']");


    public LogInComponent(WebDriver driver) {
        super(driver);
    }

    // Define the methods of the component
    public String getLogInModalAttribute() {
        return attribute(LOGIN_MODAL, "style");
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
