package com.qa.Cucumber_Acceptance_Tests.steps.api;

import io.cucumber.datatable.DataTable;
import io.cucumber.java.en.Given;
import io.cucumber.java.en.Then;
import io.cucumber.java.en.When;
import io.restassured.RestAssured;
import io.restassured.http.ContentType;
import io.restassured.response.Response;
import io.restassured.specification.RequestSpecification;
import org.testng.Assert;

import java.util.Map;

public class JsonPlaceholderApiSteps {

    private String baseUri;
    private Response response;

    @Given("the JSONPlaceholder API is available at {string}")
    public void theJsonPlaceholderApiIsAvailableAt(String baseUri) {
        this.baseUri = baseUri;
    }

    @When("I send a GET request to {string}")
    public void iSendAGetRequestTo(String path) {
        response = request().when().get(path);
    }

    /*@When("I send a POST request to {string} with:")
    public void iSendAPostRequestToWith(String path, DataTable dataTable) {
        Map<String, String> payload = dataTable.asMap(String.class, String.class);
        response = request().body(payload).when().post(path);
    }*/

    @Then("the response status code should be {int}")
    public void theResponseStatusCodeShouldBe(int expectedStatusCode) {
        Assert.assertEquals(response.getStatusCode(), expectedStatusCode, "Unexpected HTTP status code.");
    }

    @Then("the response body should contain {string} with value {int}")
    public void theResponseBodyShouldContainWithNumericValue(String field, int expectedValue) {
        assertResponseValue(field, String.valueOf(expectedValue));
    }

    /*@Then("the response body should contain {string} with value {string}")
    public void theResponseBodyShouldContainWithTextValue(String field, String expectedValue) {
        assertResponseValue(field, expectedValue);
    }*/

    private RequestSpecification request() {
        return RestAssured.given()
                .baseUri(baseUri)
                .contentType(ContentType.JSON);
    }

    private void assertResponseValue(String field, String expectedValue) {
        Object actualValue = response.jsonPath().get(field);
        Assert.assertNotNull(actualValue, "The response body does not contain the field: " + field);
        Assert.assertEquals(String.valueOf(actualValue), expectedValue, "Unexpected value for response field: " + field);
    }
}
