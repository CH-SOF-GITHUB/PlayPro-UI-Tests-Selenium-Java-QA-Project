@inventory
Feature: Swag Labs inventory
  As a shopper
  I want to browse the product catalog
  So that I can see all available products

  @inventory
  Scenario: Le catalogue contient 6 produits
    Given the standard shopper signs in with "standard_user" and password "secret_sauce"
    Then the catalog contains 6 products

  @inventory
  Scenario: Le tri par prix croissant ordonne les produits correctement
    Given the standard shopper signs in with "standard_user" and password "secret_sauce"
    When they sort products by "Price (low to high)"
    Then the product prices should be sorted from low to high

  @inventory
  Scenario: Le tri par prix décroissant ordonne les produits correctement
    Given the standard shopper signs in with "standard_user" and password "secret_sauce"
    When they sort products by "Price (high to low)"
    Then the product prices should be sorted from high to low

  @inventory
  Scenario: Le tri par nom A à Z ordonne les produits correctement
    Given the standard shopper signs in with "standard_user" and password "secret_sauce"
    When they sort products by "Name (A to Z)"
    Then the product names should be sorted from A to Z

  @inventory
  Scenario: Le tri par nom Z à A ordonne les produits correctement
    Given the standard shopper signs in with "standard_user" and password "secret_sauce"
    When they sort products by "Name (Z to A)"
    Then the product names should be sorted from Z to A

  @inventory
  Scenario: La liste des produits affiche les noms attendus
    Given the standard shopper signs in with "standard_user" and password "secret_sauce"
    Then the catalog should display the following products:
      | Sauce Labs Backpack               |
      | Sauce Labs Bike Light             |
      | Sauce Labs Bolt T-Shirt           |
      | Sauce Labs Fleece Jacket          |
      | Sauce Labs Onesie                 |
      | Test.allTheThings() T-Shirt (Red) |
