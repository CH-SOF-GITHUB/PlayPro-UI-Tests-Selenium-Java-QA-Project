package com.qa.applications.Demoblaze.pages.components;

import com.qa.applications.Demoblaze.base.BasePage;
import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;

public class AboutUsComponent extends BasePage {

    // Correction AI: Attendre que Bootstrap ait applique display:block (l'attente implicite gere le delai).
    private static final By ABOUT_US_MODAL = By.cssSelector("#videoModal[style*='display: block']");

    public AboutUsComponent(WebDriver driver) {
        super(driver);
    }

    // define the methods of the component
    public String getAboutUsModalAttribute() {
        return attribute(ABOUT_US_MODAL, "style");
    }
}
