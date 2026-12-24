package com.qa.applications.Demoblaze.config;

import io.github.bonigarcia.wdm.WebDriverManager;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebDriverException;
import org.openqa.selenium.chrome.ChromeDriver;
import org.openqa.selenium.chrome.ChromeOptions;

import java.util.logging.Level;
import java.util.logging.Logger;

public class DriverFactory {

    // Masquer l'alerte Selenium CDP
    // Garder une référence forte empêche le Garbage Collector de réactiver les logs
    private static final Logger SELENIUM_LOGGER = Logger.getLogger("org.openqa.selenium");
    private static final Logger CDP_LOGGER = Logger.getLogger("org.openqa.selenium.devtools.CdpVersionFinder");

    static {
        SELENIUM_LOGGER.setLevel(Level.OFF);
        CDP_LOGGER.setLevel(Level.OFF);
    }

    public static WebDriver createChromeDriver() {
        try {
            WebDriverManager.chromedriver().setup();
            ChromeOptions chromeOptions = new ChromeOptions();
            chromeOptions.addArguments("--incognito");
            WebDriver driver = new ChromeDriver(chromeOptions);
            driver.manage().window().maximize();
            System.out.println("Demoblaze - Chrome Web Driver (Incognito) is created successfully...");
            return driver;
        } catch (WebDriverException e) {
            e.fillInStackTrace();
            return null;
        }
    }
}