package com.qa.applications.Demoblaze.pages.components;

import com.qa.applications.Demoblaze.base.BasePage;
import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;

public class ContactComponent extends BasePage {

    // Correction AI: Attendre que Bootstrap ait applique display:block (l'attente implicite gere le delai).
    private static final By CONTACT_MODAL = By.cssSelector("#exampleModal[style*='display: block']");

    public ContactComponent(WebDriver driver) {
        super(driver);
    }

    public String getModalContactAttribute() {
        return attribute(CONTACT_MODAL, "style");
    }
}
