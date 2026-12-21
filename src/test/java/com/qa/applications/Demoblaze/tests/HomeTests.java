package com.qa.applications.Demoblaze.tests;
import com.qa.applications.Demoblaze.base.BaseTest;
import com.qa.applications.Demoblaze.pages.components.AboutUsComponent;
import com.qa.applications.Demoblaze.pages.components.ContactComponent;
import com.qa.applications.Demoblaze.pages.components.LogInComponent;
import com.qa.applications.Demoblaze.pages.components.NavbarComponent;
import org.junit.Assert;
import org.junit.Before;
import org.junit.Test;

public class HomeTests extends BaseTest {

    private NavbarComponent navbarComponent;
    private ContactComponent contactComponent;
    private AboutUsComponent aboutUsComponent;
    private LogInComponent logInComponent;

    /**
     * Les composants sont crees apres le @Before de BaseTest, quand le driver existe.
     */
    @Before
    public void initComponents() {
        navbarComponent = new NavbarComponent(driver);
        contactComponent = new ContactComponent(driver);
        aboutUsComponent = new AboutUsComponent(driver);
        logInComponent = new LogInComponent(driver);
    }

    /*@After
    public void info() {
        status = "passed" ? System.out.println("Test `" + methodName() + "` passed") : System.out.println("Test `" + methodName() + "` passed");
    }*/

    @Test
    public void homePageHasCorrectTitle() {
        String actualTitle = driver.getTitle();
        String expectedTitle = "STORE";
        Assert.assertEquals(expectedTitle, actualTitle);
    }

    @Test
    public void homePageHasCorrectUrl() {
        String actualUrl = driver.getCurrentUrl();
        String expectedUrl = "https://www.demoblaze.com/";
        Assert.assertEquals(expectedUrl, actualUrl);
    }

    @Test
    public void homePageContactModalIsOpened() {
        navbarComponent.openContact();

        String actualBodyClassAttribute = navbarComponent.getBodyModalClassAttribute();
        String actualBodyStyleAttribute = navbarComponent.getBodyModalStyleAttribute();
        String actualContactModalStyleAttribute = contactComponent.getModalContactAttribute();

        String expectedBodyClassAttribute = "modal-open";
        String expectedBodyStyleAttribute = "padding-right: 15px;";
        String expectedContactModalStyleAttribute = "display: block;";

        Assert.assertEquals(expectedBodyClassAttribute, actualBodyClassAttribute);
        Assert.assertEquals(expectedBodyStyleAttribute, actualBodyStyleAttribute);
        Assert.assertEquals(expectedContactModalStyleAttribute, actualContactModalStyleAttribute);
    }

    @Test
    public void homePageAboutUsModalIsOpened() {
        navbarComponent.openAboutUs();

        String actualBodyClassAttribute = navbarComponent.getBodyModalClassAttribute();
        String actualBodyStyleAttribute = navbarComponent.getBodyModalStyleAttribute();
        String actualAboutUsModalStyleAttribute = aboutUsComponent.getAboutUsModalAttribute();

        String expectedBodyClassAttribute = "modal-open";
        String expectedBodyStyleAttribute = "padding-right: 15px;";
        String expectedAboutUsModalStyleAttribute = "display: block;";

        Assert.assertEquals(expectedBodyClassAttribute, actualBodyClassAttribute);
        Assert.assertEquals(expectedBodyStyleAttribute, actualBodyStyleAttribute);
        Assert.assertEquals(expectedAboutUsModalStyleAttribute, actualAboutUsModalStyleAttribute);
    }

    @Test
    public void homePageCartPageIsOpened() {
        navbarComponent.openCart();

        String actualTitle = driver.getTitle();
        String expectedTitle = "STORE";
        ;

        String actualUrl = driver.getCurrentUrl();
        String expectedUrl = "https://www.demoblaze.com/cart.html";

        Assert.assertEquals(expectedTitle, actualTitle);
        Assert.assertEquals(expectedUrl, actualUrl);
    }

    @Test
    public void homePageLogInIsOpened() {
        navbarComponent.openLoginModal();

        String actualBodyClassAttribute = navbarComponent.getBodyModalClassAttribute();
        String actualBodyStyleAttribute = navbarComponent.getBodyModalStyleAttribute();
        String actualLogInModalStyleAttribute = logInComponent.getLogInModalAttribute();
        String expectedBodyClassAttribute = "modal-open";
        String expectedBodyStyleAttribute = "padding-right: 15px;";
        String expectedLogInModalStyleAttribute = "display: block;";

        Assert.assertEquals(expectedBodyClassAttribute, actualBodyClassAttribute);
        Assert.assertEquals(expectedBodyStyleAttribute, actualBodyStyleAttribute);
        Assert.assertEquals(expectedLogInModalStyleAttribute, actualLogInModalStyleAttribute);
    }
}