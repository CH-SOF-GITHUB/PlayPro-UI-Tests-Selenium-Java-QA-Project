@inventory @regression
Feature: Swag Labs product details
  As a shopper
  I want to open a product details page
  So that I can review the selected product

  @inventory @regression
  Scenario: Ouvrir le détail d'un produit
    Given the standard shopper signs in with "standard_user" and password "secret_sauce"
    When they open the product details for "Sauce Labs Backpack"
    Then the product details page should display "Sauce Labs Backpack"
