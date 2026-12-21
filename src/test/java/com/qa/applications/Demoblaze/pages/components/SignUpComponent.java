package com.qa.applications.Demoblaze.pages.components;
import com.qa.applications.Demoblaze.base.BasePage;
import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;

public class SignUpComponent extends BasePage {
    // Define the locators of sign up component
    private static final By SIGNUP_MODAL = By.cssSelector("#signInModal[style*='display: block']");


    public SignUpComponent(WebDriver driver) {
        super(driver);
    }

    // Defne the methods of the component
    public String getSignUpModalAttribute() {
        return attribute(SIGNUP_MODAL, "style");
    }
}
