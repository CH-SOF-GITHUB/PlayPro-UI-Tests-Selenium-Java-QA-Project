package com.qa.applications.SweetShop.base;

import org.junit.After;
import org.junit.Before;
import org.openqa.selenium.WebDriver;
import org.sweetshop.config.ConfigReader;
import org.sweetshop.driver.DriverFactory;

public class BaseTest {

    // Instance WebDriver du test courant (récupérée depuis DriverFactory).
    protected WebDriver driver;

    // Lecteur de configuration (browser, headless, baseUrl).
    protected ConfigReader configReader;

    @Before
    public void setUp() {
        // Charge la configuration du projet.
        configReader = new ConfigReader();

        // Permet de surcharger le navigateur, le mode headless via Maven / Jenkins (-D...), url de base.
        String browser = System.getProperty("baseUrl", configReader.getProperty("sweetshop_base_url"));
        String baseURL = System.getProperty("browser", configReader.getProperty("sweetshop_browser"));
        boolean headless = Boolean.parseBoolean(System.getProperty("headless", configReader.getProperty("sweetshop_headless")));

        // Initialise le driver isolé sur le thread courant.
        DriverFactory.setDriver(browser, headless);
        driver = DriverFactory.getDriver();

        // Ouvre la page d'accueil Sweet Shop.
        if (baseURL != null && !baseURL.isBlank()) {
            driver.get(baseURL);
            System.out.println("Home Page of sweet shop application is opened successfully ...");
        }
    }

    @After
    public void tearDown() {
        DriverFactory.removeDriver();
    }

}
