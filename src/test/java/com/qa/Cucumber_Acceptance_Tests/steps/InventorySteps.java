package com.qa.Cucumber_Acceptance_Tests.steps;

import com.qa.Cucumber_Acceptance_Tests.context.BrowserSession;
import com.qa.Cucumber_Acceptance_Tests.pages.InventoryPage;
import com.qa.Cucumber_Acceptance_Tests.pages.LoginPage;
import io.cucumber.java.en.Given;
import io.cucumber.java.en.Then;
import io.cucumber.java.en.When;
import org.openqa.selenium.WebDriver;
import org.testng.Assert;

import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

public class InventorySteps {
    private WebDriver driver() {
        return BrowserSession.getDriver();
    }

    @Given("the standard shopper signs in with {string} and password {string}")
    public void shopperSignsInWithCredentials(String username, String password) {
        new LoginPage(driver()).signIn(username, password);
    }

    @Then("the catalog contains {int} products")
    public void catalogContainsProducts(int expectedCount) {
        InventoryPage inventoryPage = new InventoryPage(driver());
        Assert.assertTrue(inventoryPage.isDisplayed(), "The product catalog should be displayed.");
        Assert.assertEquals(inventoryPage.getProductCount(), expectedCount, "The catalog should contain the expected number of products.");
    }

    @When("they sort products by {string}")
    public void theySortProductsBy(String sortOption) {
        InventoryPage inventoryPage = new InventoryPage(driver());
        Assert.assertTrue(inventoryPage.isDisplayed(), "The product catalog should be displayed before sorting.");
        inventoryPage.sortBy(sortOption);
    }

    @Then("the product prices should be sorted from low to high")
    public void theProductPricesShouldBeSortedFromLowToHigh() {
        InventoryPage inventoryPage = new InventoryPage(driver());
        Assert.assertTrue(inventoryPage.arePricesSortedAscending(),
                "Product prices should be sorted in ascending order, but were: " + inventoryPage.getDisplayedPrices());
    }

    @Then("the product prices should be sorted from high to low")
    public void theProductPricesShouldBeSortedFromHighToLow() {
        InventoryPage inventoryPage = new InventoryPage(driver());
        Assert.assertTrue(inventoryPage.arePricesSortedDescending(),
                "Product prices should be sorted in descending order, but were: " + inventoryPage.getDisplayedPrices());
    }

    @Then("the product names should be sorted from A to Z")
    public void theProductNamesShouldBeSortedFromAToZ() {
        InventoryPage inventoryPage = new InventoryPage(driver());
        Assert.assertTrue(inventoryPage.areNamesSortedAscending(),
                "Product names should be sorted A to Z, but were: " + inventoryPage.getDisplayedNames());
    }

    @Then("the product names should be sorted from Z to A")
    public void theProductNamesShouldBeSortedFromZToA() {
        InventoryPage inventoryPage = new InventoryPage(driver());
        Assert.assertTrue(inventoryPage.areNamesSortedDescending(),
                "Product names should be sorted Z to A, but were: " + inventoryPage.getDisplayedNames());
    }

    @Then("the catalog should display the following products:")
    public void catalogShouldDisplayFollowingProducts(List<String> expectedNames) {
        InventoryPage inventoryPage = new InventoryPage(driver());
        Assert.assertTrue(inventoryPage.isDisplayed(), "The product catalog should be displayed.");
        List<String> actualNames = new ArrayList<>(inventoryPage.getDisplayedNames());
        List<String> expected = new ArrayList<>(expectedNames);
        Collections.sort(actualNames);
        Collections.sort(expected);
        Assert.assertEquals(actualNames, expected, "The catalog should display the expected products.");
    }
}
