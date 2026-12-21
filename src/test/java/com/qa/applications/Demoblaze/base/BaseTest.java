package com.qa.applications.Demoblaze.base;
import java.time.Duration;
import org.junit.After;
import org.junit.Assert;
import org.junit.Before;
import org.junit.Rule;
import org.junit.rules.TestName;
import org.openqa.selenium.WebDriver;
import com.qa.applications.Demoblaze.config.ConfigReader;
import com.qa.applications.Demoblaze.config.DriverFactory;
import com.qa.tests.TakeScreenshot;

/**
 * Socle des tests : navigateur maximal, attente implicite et URL de base via la configuration.
 */
public class BaseTest {

    private final ConfigReader config = new ConfigReader();
    private final TakeScreenshot screenshot = new TakeScreenshot();

    /** Regle JUnit 4 qui donne acces au nom du test en cours. */
    @Rule
    public final TestName testName = new TestName();

    protected WebDriver driver;

    @Before
    public void setUp() {
        driver = DriverFactory.createChromeDriver();
        Assert.assertNotNull(driver);
        driver.manage().timeouts().implicitlyWait(Duration.ofSeconds(config.getImplicitWaitSeconds()));
        driver.get(config.getBaseUrl());
        System.out.println("Demoblaze - Browser is initialized successfully ...");
    }

    @After
    public void tearDown() {
        if (driver != null) {
            screenshot.takeTestScreenshot(driver, methodName());
            driver.quit();
            System.out.println("Demoblaze - Browser is closed successfully ...");
        }
    }

    /** Nom de la methode de test en cours (utilisable pour les captures et le reporting). */
    public String methodName() {
        String name = testName.getMethodName();
        return name == null ? "" : name;
    }
}
