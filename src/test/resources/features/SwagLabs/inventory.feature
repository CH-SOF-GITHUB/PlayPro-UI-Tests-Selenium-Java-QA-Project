@swagLabsInventory
Feature: Swag Labs Inventory
  As a User,
  I want to browse and sort the products,
  so that I can find the item I want to buy.

  Background:
    Given The user is logged in as "standard_user" and "secret_sauce"

  @swag-0001
  Scenario: Inventory  displays all products
    Then The inventory page should display 6 products

  @swag-0002
  Scenario: Verify default inventory page layout and headers
    Then The page header displays burger menu button and shopping cart icon and app logo "Swag Labs"
    And The page sub header displays "Products" label and Products Sort
    And A footer exists at bottom of page

  @swag-0003
  Scenario: Verify Products details and prices
    Then Each product has a non-empty name
    And Each product has a non-empty description
    And Each product has a price
    And Each product has a valid non-broken image asset
    And Each product has a "Add to cart" button

  @swag-0004
  Scenario: Sort Products by Name de (A à Z)
    When Select "Name (A to Z)" from the sort dropdown
    Then The First Product in List is "Sauce Labs Backpack"
    And The Last Product in List is "Test.allTheThings() T-Shirt (Red)"

  @swag-0005
  Scenario: Sort Products by Name de (Z à A)
    When Select "Name (Z to A)" from the sort dropdown
    Then The First Product in List is "Test.allTheThings() T-Shirt (Red)"
    And The Last Product in List is "Sauce Labs Backpack"

  @swag-0006
  Scenario: Sort Products by Price de (low to high)
    When Select "Price (low to high)" from the sort dropdown
    Then The First Product in List is "Sauce Labs Onesie"
    And The Last Product in List is "Sauce Labs Fleece Jacket"

  @swag-0007
  Scenario: Sort Products by Price de (high to low)
    When Select "Price (high to low)" from the sort dropdown
    Then The First Product in List is "Sauce Labs Fleece Jacket"
    And The Last Product in List is "Sauce Labs Onesie"

  @swag-0008
  Scenario: Add single Product to cart
    When The user clicks on a product "Sauce Labs Fleece Jacket"
    Then The shopping cart counter equal to 1
