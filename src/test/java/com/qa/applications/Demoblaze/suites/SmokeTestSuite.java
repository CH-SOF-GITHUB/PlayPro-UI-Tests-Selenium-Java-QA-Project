package com.qa.applications.Demoblaze.suites;
// Suite JUnit 4 (@RunWith(Suite.class)) pour lancer les tests critiques


import com.qa.applications.Demoblaze.tests.HomeTests;
import org.junit.runner.RunWith;
import org.junit.runners.Suite;

@RunWith(Suite.class)
@Suite.SuiteClasses({
        HomeTests.class
})
public class SmokeTestSuite {

    // Cette classe reste complètement vide.
    // Elle sert uniquement de point d'entrée pour Junit 4.
}
