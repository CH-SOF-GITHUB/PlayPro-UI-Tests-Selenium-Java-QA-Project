package com.qa.applications.Demoblaze.suites;

import com.qa.applications.Demoblaze.tests.LoginTests;
import org.junit.runner.RunWith;
import org.junit.runners.Suite;

@RunWith(CustomSuiteRunner.class)
@Suite.SuiteClasses({
        LoginTests.class
})
public class LoginTestSuite {
}