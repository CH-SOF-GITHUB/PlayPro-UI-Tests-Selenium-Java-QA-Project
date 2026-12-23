package com.qa.Cucumber_Acceptance_Tests.runners;

import org.junit.platform.suite.api.ConfigurationParameter;
import org.junit.platform.suite.api.IncludeEngines;
import org.junit.platform.suite.api.SelectDirectories;
import org.junit.platform.suite.api.Suite;
import org.junit.platform.suite.api.SuiteDisplayName;

import static io.cucumber.junit.platform.engine.Constants.FILTER_TAGS_PROPERTY_NAME;
import static io.cucumber.junit.platform.engine.Constants.GLUE_PROPERTY_NAME;
import static io.cucumber.junit.platform.engine.Constants.JUNIT_PLATFORM_NAMING_STRATEGY_PROPERTY_NAME;
import static io.cucumber.junit.platform.engine.Constants.PLUGIN_PROPERTY_NAME;

/**
 * JUnit 5 entry point for the JSONPlaceholder API example.
 *
 * <p>Run with {@code mvn test -Pjunit5 -Dtest=RunApiCucumberTest}. Only the API
 * glue is loaded, so no browser is started for these scenarios.</p>
 */
@Suite
@SuiteDisplayName("Cucumber API Tests (JUnit 5)")
@IncludeEngines("cucumber")
@SelectDirectories("src/test/java/com/qa/Cucumber_Acceptance_Tests/features/api")
@ConfigurationParameter(
        key = GLUE_PROPERTY_NAME,
        value = "com.qa.Cucumber_Acceptance_Tests.steps.api"
)
@ConfigurationParameter(key = FILTER_TAGS_PROPERTY_NAME, value = "@api")
@ConfigurationParameter(
        key = PLUGIN_PROPERTY_NAME,
        value = "pretty,html:target/cucumber-api-report.html,json:target/cucumber-api-report.json,junit:target/cucumber-api-report.xml"
)
@ConfigurationParameter(key = JUNIT_PLATFORM_NAMING_STRATEGY_PROPERTY_NAME, value = "long")
public class RunApiCucumberTest {
}
