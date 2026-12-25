package com.qa.applications.Demoblaze.base;

import java.time.Duration;

import com.qa.utilities.ExcelReportManager;
import org.junit.After;
import org.junit.Assert;
import org.junit.Before;
import org.junit.Rule;
import org.junit.rules.TestName;
import org.junit.rules.TestWatcher;
import org.junit.runner.Description;
import org.json.simple.JSONObject;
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

    /**
     * Regle JUnit 4 qui donne acces au nom du test en cours.
     */
    @Rule
    public final TestName testName = new TestName();

    protected WebDriver driver;

    protected String status = "UNKNOWN";

    /**
     * pour brancher ExcelReportManager, on calcule la durée du test
     */
    private long testStartTime;
    private String errorMessage = null;
    private String lastScreenshotPath = null;

    /**
     * Regle JUnit 4 TestWatcher
     */
    @Rule
    public TestWatcher testWatcher = new TestWatcher() {
        @Override
        protected void succeeded(Description description) {
            super.succeeded(description);
            status = "PASSED";
            System.out.println("Test `" + description.getMethodName() + "` " + status);
        }

        @Override
        protected void failed(Throwable e, Description description) {
            super.failed(e, description);
            status = "FAILED";
            System.out.println("Test `" + description.getMethodName() + "` " + status);
            errorMessage = e.getMessage();
        }

        @Override
        protected void starting(Description description) {
            super.starting(description);
            System.out.println("--------- Test `" + description.getMethodName() + "` is executed... ---------");

            testStartTime = System.currentTimeMillis();
            errorMessage = null;
            lastScreenshotPath = null;
        }

        @Override
        protected void finished(Description description) {
            System.out.println("--------- Test `" + description.getMethodName() + "` is finished... ---------\n");
            super.finished(description);
            long duration = System.currentTimeMillis() - testStartTime;

            TestInfo info = description.getAnnotation(TestInfo.class);
            String application = info != null ? info.application() : "Demoblaze";
            String testType = info != null ? info.testType() : "Fonctionnel";
            String testDescription = info != null ? info.description() : "";
            String testSteps = info != null ? info.steps() : "";

            ExcelReportManager.addResult(
                    application,
                    testType,
                    testDescription,
                    testSteps,
                    description.getTestClass().getSimpleName(),
                    description.getMethodName(),
                    status,
                    duration,
                    errorMessage,
                    lastScreenshotPath
                    );
        }
    };

    /**
     * Donnees produit accessibles aux classes de test : demoblaze_products.json
     * est charge par ConfigReader, disponible ici via le champ prive "config".
     */
    protected JSONObject loadJsonFile() {
        return config.loadJsonFile();
    }

    protected JSONObject loadJsonFile2() {
        return config.loadJsonFile2();
    }

    protected JSONObject loadJsonFile3() {
        return config.loadJsonFile3();
    }

    protected JSONObject loadJsonFile4() {
        return config.loadJsonFile4();
    }

    protected JSONObject loadJsonFile5() {
        return config.loadJsonFile5();
    }

    protected JSONObject loadJsonFile6() {
        return config.loadJsonPlaceOrders();
    }

    /**
     * Regle JUnit 4 récupère url properties
     */
    protected String loadIndexUrl() {
        return config.loadIndexPageByUrl();
    }

    @Before
    public void setUp() {
        driver = DriverFactory.createChromeDriver();
        Assert.assertNotNull(driver);
        driver.manage().timeouts().implicitlyWait(Duration.ofSeconds(config.getImplicitWaitSeconds()));
        driver.manage().timeouts().pageLoadTimeout(Duration.ofSeconds(10));
        driver.get(config.getBaseUrl());
        System.out.println("Demoblaze - Browser is initialized successfully ...");
    }

    /*@After
    public void info() {
        System.out.println("Test `" + methodName() + "` passed");
    }*/

    @After
    public void tearDown() {
        if (driver != null) {
            try {
                lastScreenshotPath = screenshot.takeTestScreenshot(driver, methodName());
            } catch (Exception e) {
                e.printStackTrace();
            } finally {
                try {
                    driver.quit();
                    System.out.println("Demoblaze - Browser is closed successfully ...");
                } catch (Exception e) {
                    System.out.println("Demoblaze - Browser could not be closed : " + e.getMessage());
                } finally {
                    driver = null;
                }
            }
        }
    }

    /**
     * Nom de la methode de test en cours (utilisable pour les captures et le reporting).
     */
    public String methodName() {
        String name = testName.getMethodName();
        return name == null ? "" : name;
    }
}
