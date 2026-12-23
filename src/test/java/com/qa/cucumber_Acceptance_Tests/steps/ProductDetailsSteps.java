package com.qa.Cucumber_Acceptance_Tests.steps;

import com.qa.Cucumber_Acceptance_Tests.context.BrowserSession;
import com.qa.Cucumber_Acceptance_Tests.pages.InventoryPage;
import com.qa.Cucumber_Acceptance_Tests.pages.ProductDetailsPage;
import io.cucumber.java.en.Then;
import io.cucumber.java.en.When;
import org.openqa.selenium.WebDriver;
import org.testng.Assert;

public class ProductDetailsSteps {

    private WebDriver driver() {
        return BrowserSession.getDriver();
    }

    @When("they open the product details for {string}")
    public void theyOpenTheProductDetailsFor(String productName) {
        InventoryPage inventoryPage = new InventoryPage(driver());
        Assert.assertTrue(inventoryPage.isDisplayed(), "The product catalog should be displayed before opening details.");
        inventoryPage.openProductDetails(productName);
    }

    @Then("the product details page should display {string}")
    public void theProductDetailsPageShouldDisplay(String expectedProductName) {
        ProductDetailsPage detailsPage = new ProductDetailsPage(driver());
        Assert.assertTrue(detailsPage.isDisplayed(), "The product details page should be displayed.");
        Assert.assertEquals(detailsPage.getProductName(), expectedProductName,
                "The product details page should display the selected product.");
    }
}
