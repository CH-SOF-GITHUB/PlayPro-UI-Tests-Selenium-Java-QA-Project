package com.qa.tests;

import org.qa.pages.PlayProV3.Activites.WebEXP1Page;
import org.qa.pages.PlayProV3.Activites.WebEXP2Page;
import org.qa.pages.PlayProV3.WebCartPage;
import org.qa.pages.PlayProV3.WebDevisEntreprise;
import org.qa.pages.PlayProV3.WebReservationPage;
import org.apache.commons.io.FileUtils;
import org.apache.commons.logging.Log;
import org.apache.commons.logging.LogFactory;
import org.openqa.selenium.OutputType;
import org.openqa.selenium.TakesScreenshot;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.chrome.ChromeDriver;
import org.openqa.selenium.chrome.ChromeOptions;
import org.openqa.selenium.support.ui.WebDriverWait;
import org.testng.ITestResult;
import org.testng.annotations.AfterMethod;
import org.testng.annotations.BeforeMethod;

import java.io.File;
import java.io.IOException;
import java.time.Duration;
import static org.qa.utilities.LTStatus.markTestStatusViaJS;

public class BaseTest {
    // define web driver
    protected WebDriver driver;

    // define log from apache
    Log log = LogFactory.getLog(BaseTest.class);

    // define explicit wait object
    protected WebDriverWait Wait;

    // define page objects
    protected WebEXP2Page webEXP2Page = null;
    protected WebReservationPage webReservationPage = null;
    protected WebEXP1Page webEXP1Page = null;
    protected WebCartPage webCartPage = null;
    protected WebDevisEntreprise webDevisEntreprise = null;

    @BeforeMethod
    public void setUp() {
        log.info("Starting WebDriver...");

        ChromeOptions options = new ChromeOptions();

        // 🔥 default = false (LOCAL)
        String headless = System.getProperty("headless", "false");

        if (headless.equals("true")) {
            options.addArguments("--headless=new");
            options.addArguments("--window-size=1920,1080");
        }

        // 🔥 COMMON STABLE OPTIONS (LOCAL + CI)
        options.addArguments("--no-sandbox");
        options.addArguments("--disable-dev-shm-usage");
        options.addArguments("--disable-gpu");

        // 🔥 IMPORTANT FIX: always set window size (CI + local)
        // options.addArguments("--window-size=1920,1080");

        driver = new ChromeDriver(options);

        // ❌ DO NOT USE maximize in CI (and avoid it globally)
        // driver.manage().window().maximize(); ❌ REMOVE
        driver.manage().window().maximize();
        Wait = new WebDriverWait(driver, Duration.ofSeconds(25));

        webReservationPage = new WebReservationPage(driver);
        webEXP1Page = new WebEXP1Page(driver);
        webEXP2Page = new WebEXP2Page(driver);
        webCartPage = new WebCartPage(driver);
        webDevisEntreprise = new WebDevisEntreprise(driver);

        log.info("Navigating to application...");
        driver.get("https://chakerqa.playpro.fr/connexion");
    }

    @AfterMethod
    public void tearDown(ITestResult result) throws IOException {
        if (result.getStatus() == ITestResult.FAILURE) {
            File srcFile = ((TakesScreenshot) driver).getScreenshotAs(OutputType.FILE);
            File targetFile = new File("target/selenium/java/screenshots/failure/" + result.getMethod().getMethodName() + ".png");
            FileUtils.copyFile(srcFile, targetFile);
        }

        markTestStatusViaJS(driver, String.valueOf(result.getStatus() == ITestResult.SUCCESS), "Test " + result.getMethod().getMethodName() + " " + (result.getStatus() == ITestResult.SUCCESS ? "passed" : "failed"));

        if (driver != null) {
            log.info("Closing WebDriver...");
            driver.quit();
        }
    }
}
