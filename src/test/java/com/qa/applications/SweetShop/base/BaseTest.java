package com.qa.applications.SweetShop.base;

import java.time.Duration;

import com.qa.applications.SweetShop.listeners.TestLifeCycleWatcher;
import org.junit.Before;
import org.junit.Rule;
import org.openqa.selenium.WebDriver;
import org.sweetshop.config.ConfigReader;
import org.sweetshop.driver.DriverFactory;
import org.sweetshop.pages.HomePage;

public class BaseTest {

    private static final Duration EXPLICIT_WAIT_TIMEOUT = Duration.ofSeconds(15);

    // Instance WebDriver du test courant (récupérée depuis DriverFactory).
    protected WebDriver driver;

    // Lecteur de configuration (browser, headless, baseUrl).
    protected ConfigReader configReader;

    // Page objet de la page d'accueil Sweet Shop.
    protected HomePage homePage;

    // Règle JUnit 4 : capture d'écran sur échec puis fermeture du navigateur (dans finished()).
    // Pas de @After ici : JUnit exécute @After avant failed(), ce qui fermerait le driver trop tôt.
    @Rule
    public TestLifeCycleWatcher failure = new TestLifeCycleWatcher();

    @Before
    public void setUp() {
        // Charge la configuration du projet.
        configReader = new ConfigReader();

        // Permet de surcharger le navigateur, l'url de base et le mode headless via Maven / Jenkins (-D...).
        String browser = System.getProperty("browser", configReader.getProperty("sweetshop_browser", "chrome"));
        String baseURL = System.getProperty("baseUrl", configReader.getProperty("sweetshop_base_url", "https://sweetshop.vivrichards.co.uk/"));
        boolean headless = Boolean.parseBoolean(System.getProperty("headless", configReader.getProperty("sweetshop_headless", "false")));

        // Initialise le driver isolé sur le thread courant.
        DriverFactory.setDriver(browser, headless);
        driver = DriverFactory.getDriver();

        // Ouvre la page d'accueil Sweet Shop et attend son chargement effectif.
        if (baseURL != null && !baseURL.isBlank()) {
            driver.get(baseURL);
            System.out.println("--------- SweetShop - Home Page is opened successfully ---------");
        }
    }

}