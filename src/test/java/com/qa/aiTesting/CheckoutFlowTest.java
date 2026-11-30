package com.qa.aiTesting;

import org.testng.Assert;
import org.testng.annotations.Test;

import java.util.List;

/** Exercises adding multiple products to a cart and completing checkout. */
public class CheckoutFlowTest extends SwagLabsTestBase {

    @Test(description = "Add multiple products and complete a Swag Labs checkout")
    public void completesCheckoutWithMultipleProducts() {
        loginAsStandardUser();
        inventoryPage.addProduct("sauce-labs-backpack", "1");
        inventoryPage.addProduct("sauce-labs-bike-light", "2");
        Assert.assertEquals(inventoryPage.getCartBadgeText(), "2", "Cart badge should show two products");

        cartPage.open();
        Assert.assertEquals(cartPage.getItemCount(), 2, "Cart should contain both selected products");
        cartPage.checkout();

        checkoutPage.enterFirstName("Jane");
        checkoutPage.enterLastName("Doe");
        checkoutPage.enterPostalCode("02138");
        checkoutPage.continueCheckout();
        checkoutPage.waitForOverview();
        Assert.assertEquals(checkoutPage.getOverviewItemCount(), 2, "Checkout overview should list both selected products");
        checkoutPage.finishOrder();
        Assert.assertEquals(checkoutPage.getCompletionMessage(), "Thank you for your order!", "Checkout should display the final order confirmation");
    }

    @Test(description = "Cancel checkout from information and overview without losing the cart")
    public void cancelCheckoutStepsPreservesCartState() {
        String productName = "Sauce Labs Backpack";
        String productId = "sauce-labs-backpack";

        loginAsStandardUser();
        inventoryPage.addProduct(productId, "1");
        cartPage.open();
        Assert.assertEquals(cartPage.getItemNames(), List.of(productName), "Cart should contain the selected product before checkout");

        cartPage.checkout();
        // cancel from step-one.html
        checkoutPage.cancelInformationStep();
        Assert.assertTrue(cartPage.isCartUrl(), "Cancel from checkout information should return to cart.html");
        Assert.assertEquals(cartPage.getItemNames(), List.of(productName), "Product should remain in the cart after cancelling checkout information");

        cartPage.checkout();
        checkoutPage.enterFirstName("Jane");
        checkoutPage.enterLastName("Doe");
        checkoutPage.enterPostalCode("02138");
        checkoutPage.continueCheckout();
        checkoutPage.waitForOverview();
        Assert.assertEquals(checkoutPage.getOverviewItemCount(), 1, "Overview should retain the selected product");
        // cancel from step-two.html
        checkoutPage.cancelOverview();
        Assert.assertTrue(inventoryPage.isInventoryUrl(), "Cancel from overview should return to inventory.html");
        Assert.assertEquals(inventoryPage.getCartBadgeText(), "1", "Cart badge should remain active after cancelling the overview");
        Assert.assertEquals(inventoryPage.getProductActionText(productId), "Remove", "Inventory should still mark the product as added to the cart");
    }
}
