package com.qa.applications.Demoblaze.suites;
// Suite JUnit 4 (@RunWith(Suite.class)) pour lancer les tests critiques


import com.qa.applications.Demoblaze.tests.*;
import org.junit.runner.RunWith;
import org.junit.runners.Suite;

@RunWith(CustomSuiteRunner.class)
@Suite.SuiteClasses({
        //LogoutTests.class,
        //ErrorLoginTests.class,
        //LoginTests.class,
        //HomeTests.class,
        //HomeCategoriesTests.class,
        //ParmLoginTests.class
        //AddNewProductTests.class
        //LogoutTests.class,
        CartTests.class,
        ParmCartTests.class
})
public class SmokeTestSuite {

    // Cette classe reste complètement vide.
    // Elle sert uniquement de point d'entrée pour Junit 4.
}