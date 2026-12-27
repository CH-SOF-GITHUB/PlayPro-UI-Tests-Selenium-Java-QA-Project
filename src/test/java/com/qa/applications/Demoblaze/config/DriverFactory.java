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

            // Active le mode headless si -Dheadless=true est passé en ligne de commande
            if ("true".equalsIgnoreCase(System.getProperty("headless"))) {
                chromeOptions.addArguments("--headless=new");
                chromeOptions.addArguments("--window-size=1920,1080");
                chromeOptions.addArguments("--disable-gpu");
                chromeOptions.addArguments("--no-sandbox");
                chromeOptions.addArguments("--disable-dev-shm-usage");
            }

            WebDriver driver = new ChromeDriver(chromeOptions);
            if (!"true".equalsIgnoreCase(System.getProperty("headless"))) {
                driver.manage().window().maximize();
            }
            System.out.println("Demoblaze - Chrome Web Driver (Incognito) is created successfully...");
            return driver;
        } catch (WebDriverException e) {
            // changer e.fillInStackTrace() n'affiche rien, donc si Chrome ne démarre pas dans
            // Jenkins, vous n'aurez aucune cause dans le log.
            System.out.println("Demoblaze - Chrome Web Driver could not be created : " + e.getMessage());
            return null;
        }
    }
}