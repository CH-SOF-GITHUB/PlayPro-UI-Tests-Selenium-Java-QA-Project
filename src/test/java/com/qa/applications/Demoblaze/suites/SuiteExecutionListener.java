package com.qa.applications.Demoblaze.suites;

import com.qa.utilities.ExcelReportManager;
import org.junit.runner.Description;
import org.junit.runner.Result;
import org.junit.runner.notification.Failure;
import org.junit.runner.notification.RunListener;


// Alternative avancé: RunListener (compteur global de réussites et échecs)
/*
 * SI vous voulez compter automatiquement le nombre total des tests exécutées, réussis ou échoués
 * à la fin de chaque suite de test, JUnit 4 propose RunListener (utilisé via Maven Surefire ou un JUnitCore runner).
 * */
public class SuiteExecutionListener extends RunListener {

    @Override
    public void testSuiteStarted(Description description) throws Exception {
        super.testSuiteStarted(description);
        if(description.getDisplayName().endsWith("Suite")) {
            System.out.println("==================================================================");
            System.out.println("Launch of Test Suite --> `" + description.getDisplayName() + "` ... ");
            System.out.println("==================================================================");
        }
        System.out.flush();
    }

    @Override
    public void testSuiteFinished(Description description) throws Exception {
        super.testSuiteFinished(description);
        if(description.getDisplayName().endsWith("Suite")) {
            System.out.println("==================================================================");
            System.out.println("End of Test Suite --> `" + description.getDisplayName() + "` ... ");
            System.out.println("==================================================================");
        }
        System.out.flush();
    }

    @Override
    public void testFailure(Failure failure) throws Exception {
        System.out.println("=================================================================");
        System.err.println("[FAILED] In Test Suite --> " + failure.getTestHeader() + " -> " + failure.getMessage());
        System.out.println("=================================================================");
        System.out.flush();
        super.testFailure(failure);
    }

    @Override
    public void testIgnored(Description description) throws Exception {
        System.out.println("=================================================================");
        System.out.println("Test Ignored  --> : " + description.getMethodName());
        System.out.println("=================================================================");
        System.out.flush();
        super.testIgnored(description);
    }

    @Override
    public void testRunFinished(Result result) throws Exception {
        ExcelReportManager.generateExcelReport();
        super.testRunFinished(result);
    }
}