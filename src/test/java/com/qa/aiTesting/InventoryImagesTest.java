package com.qa.aiTesting;

import java.util.List;

import org.testng.Assert;
import org.testng.annotations.Test;

/** Verifies that every inventory product image is visible and loaded. */
public class InventoryImagesTest extends SwagLabsTestBase {

    @Test(description = "All inventory product images are visible and loaded")
    public void allProductImagesAreVisibleAndLoaded() {
        loginAsStandardUser();
        List<String> invalidImages = inventoryPage.getInvalidProductImageSources();
        Assert.assertTrue(invalidImages.isEmpty(), "Inventory contains invisible or unloaded product images: " + invalidImages);
    }
}
