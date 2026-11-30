package com.qa.aiTesting;

import org.testng.Assert;
import org.testng.Reporter;
import org.testng.annotations.Test;

import com.qa.aiTesting.pages.CartManagementPage;

/**
 * Tests cart removals and Reset App State using the cart management page facade.
 */
public class CartManagementTest extends SwagLabsTestBase {

    @Test(description = "Remove products from inventory and cart and verify the badge count")
    public void removesProductsFromInventoryAndCart() {
        loginAsStandardUser();
        CartManagementPage managementPage = new CartManagementPage(driver, WAIT_TIMEOUT);
        managementPage.addProduct("sauce-labs-backpack", "1");
        managementPage.addProduct("sauce-labs-bike-light", "2");
        managementPage.addProduct("sauce-labs-bolt-t-shirt", "3");
        Assert.assertEquals(managementPage.getCartBadgeText(), "3", "Badge should show three products");

        managementPage.removeProductFromInventory("sauce-labs-bolt-t-shirt", "2");
        managementPage.openCart();
        managementPage.removeProductFromCart("sauce-labs-bike-light", "1");
        Assert.assertEquals(managementPage.getCartBadgeText(), "1",
                "Badge should show one product after removing two products");
    }

    @Test(description = "Reset App State removes the cart badge from the DOM")
    public void resetAppStateClearsCartBadge() {
        loginAsStandardUser();
        CartManagementPage managementPage = new CartManagementPage(driver, WAIT_TIMEOUT);
        managementPage.addProduct("sauce-labs-backpack", "1");
        managementPage.addProduct("sauce-labs-bike-light", "2");
        Assert.assertEquals(managementPage.getCartBadgeText(), "2", "Badge should show two products before reset");

        managementPage.resetAppState();
        Assert.assertTrue(managementPage.isCartBadgeAbsentFromDom(),
                "Cart badge should be removed from the DOM after Reset App State");
    }

    @Test(description = "Cart survives refresh and reports its state after logout and login")
    public void cartPersistenceAcrossRefreshAndRelogin() {
        String backpackId = "sauce-labs-backpack";
        String bikeLightId = "sauce-labs-bike-light";

        loginAsStandardUser();
        inventoryPage.addProduct(backpackId, "1");
        inventoryPage.addProduct(bikeLightId, "2");

        inventoryPage.refreshPage();
        Assert.assertEquals(inventoryPage.getCartBadgeText(), "2", "Cart badge should remain at two after refreshing inventory.html");

        sideMenuPage.open();
        sideMenuPage.logout();
        Assert.assertTrue(loginPage.isLoginFormDisplayed(), "Logout should return to the login form");

        loginPage.login("standard_user", "secret_sauce");
        inventoryPage.waitUntilLoaded();

        String backpackAction = inventoryPage.getProductActionText(backpackId);
        String bikeLightAction = inventoryPage.getProductActionText(bikeLightId);
        /*if (inventoryPage.isCartBadgeAbsentFromDom()) {
            Assert.assertEquals(backpackAction, "Add to cart", "If logout resets the cart, the Backpack button should be Add to cart");
            Assert.assertEquals(bikeLightAction, "Add to cart", "If logout resets the cart, the Bike Light button should be Add to cart");
            Reporter.log("Observed behavior: logout and re-login reset the cart.", true);
        } else */
        {
            Assert.assertEquals(inventoryPage.getCartBadgeText(), "2", "If logout preserves the cart, its badge should still show two");
            Assert.assertEquals(backpackAction, "Remove", "If logout preserves the cart, Backpack should remain selected");
            Assert.assertEquals(bikeLightAction, "Remove", "If logout preserves the cart, Bike Light should remain selected");
            Reporter.log("Observed behavior: logout and re-login preserved the cart.", true);
        }
    }
}
