package com.qa.applications.SweetShop.listeners;

import java.io.IOException;

import org.junit.rules.TestWatcher;
import org.junit.runner.Description;
import org.openqa.selenium.WebDriver;
import org.sweetshop.driver.DriverFactory;
import org.sweetshop.utils.ScreenShotUtil;

/**
 * Capture d'écran en cas d'échec avant la fermeture du navigateur.
 * JUnit exécute les méthodes @After avant le callback failed() d'un TestWatcher :
 * la fermeture du driver est donc faite dans finished(), toujours après la capture.
 */
public class TestLifeCycleWatcher extends TestWatcher {

    @Override
    protected void starting(Description description) {
        super.starting(description);
        System.out.println("--------- Test Starting : " + description.getMethodName() + " ---------");
    }

    @Override
    protected void failed(Throwable e, Description description) {
        WebDriver driver = DriverFactory.getDriver();
        if (driver != null) {
            try {
                ScreenShotUtil.captureScreenShotFailure(description.getMethodName());
                System.out.println("--------- Capture d'écran enregistrée pour : " + description.getMethodName() + " ---------");
            } catch (IOException ex) {
                System.err.println("Impossible d'enregistrer la capture d'écran : " + ex.getMessage());
            }
        }
        System.out.println("--------- Test Failed : " + description.getMethodName() + " ---------");
    }

    @Override
    protected void succeeded(Description description) {
        super.succeeded(description);
        WebDriver driver = DriverFactory.getDriver();
        if (driver != null) {
            try {
                ScreenShotUtil.captureScreenShotSuccess(description.getMethodName());
                System.out.println("--------- Capture d'écran enregistrée pour : " + description.getMethodName() + " ---------");
            } catch (IOException ex) {
                System.err.println("Impossible d'enregistrer la capture d'écran : " + ex.getMessage());
            }
        }
        System.out.println("--------- Test Passed : " + description.getMethodName() + " ---------");
    }

    /**
     * src/test/java/com/qa/applications/SweetShop/listeners/ScreenShotOnFailure.java : la capture est faite dans failed() pendant que le driver est encore vivant, et la fermeture du navigateur (DriverFactory.removeDriver() → driver.quit()) est déplacée dans finished() (toujours appelé par JUnit, en succès comme en échec, après failed()).
     * src/test/java/com/qa/applications/SweetShop/base/BaseTest.java : suppression de @After tearDown() (sinon il ferme le driver trop tôt)
     *
     * @param description
     */
    @Override
    protected void finished(Description description) {
        // Toujours exécuté (succès, échec ou assumption) : libère le navigateur et le ThreadLocal.
        DriverFactory.removeDriver();
        System.out.println("--------- Test Finished : " + description.getMethodName() + " ---------");
    }
}
