package com.qa.applications.Demoblaze.pages.components;

import com.qa.applications.Demoblaze.base.BasePage;
import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;

public class LogInComponent extends BasePage {
    // Define the locators of log in component
    private static final By LOGIN_MODAL = By.cssSelector("#logInModal[style*='display: block']");

    public LogInComponent(WebDriver driver) {
        super(driver);
    }

    // Define the methods of the component
    public String getLogInModalAttribute() {
        return attribute(LOGIN_MODAL, "style");
    }
}
