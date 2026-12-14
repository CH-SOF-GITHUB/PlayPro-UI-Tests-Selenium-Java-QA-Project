@cart
Feature: Swag Labs Cart
  As an authenticated user
  I want to add and manage products in my cart
  So that I can review my selection before checkout

  @smoke @newProduct
  Scenario: Add new product
    Given I am on the login page
    When I enter valid credentials
    Then I should be redirected to the inventory page
    And I add any product from the inventory page
    Then The cart badge account should be incremented
    And I click on the cart link
    Then I should be redirected to the cart page
    And The cart should be contain the product already added

  @smoke @multipleProducts
  Scenario: Add multiple products
    Given I am on the login page
    When I enter valid credentials
    Then I should be redirected to the inventory page
    And I add multiple products from the inventory page
    Then The cart badge account should be equal to number of products added
    And I click on the cart link
    Then I should be redirected to the cart page
    And The cart should be contain the products already added

  @smoke @newProduct @remove
  Scenario: Add new product and delete it from cart
    Given I am on the login page
    When I enter valid credentials
    Then I should be redirected to the inventory page
    And I add any product from the inventory page
    Then The cart badge account should be incremented
    And I click on the cart link
    Then I should be redirected to the cart page
    And The cart should be contain the product already added
    And I click on Remove button
    Then The product should be deleted and The cart should be empty

  @smoke @multipleProducts @remove
  Scenario: Add multiple products and delete them from cart
    Given I am on the login page
    When I enter valid credentials
    Then I should be redirected to the inventory page
    And I add multiple products from the inventory page
    Then The cart badge account should be equal to number of products added
    And I click on the cart link
    Then I should be redirected to the cart page
    And The cart should be contain the products already added
    And I click on Remove button for in front of each product
    Then All products should be deleted and The cart should be empty

  @smoke @multipleProducts @continueShopping
  Scenario: Add multiple products and continue to the shopping
    Given I am on the login page
    When I enter valid credentials
    Then I should be redirected to the inventory page
    And I add multiple products from the inventory page
    Then The cart badge account should be equal to number of products added
    And I click on the cart link
    Then I should be redirected to the cart page
    And The cart should be contain the products already added
    And I click on "Continue Shopping" button
    Then I should be return to the inventory page
    And the cart state should be conserved

  @smoke @cartEmpty
  Scenario: Cart is by default is empty
    Given I am on the login page
    When I enter valid credentials
    Then I should be redirected to the inventory page
    And I click on the cart link
    Then I should be redirected to the cart page
    And The cart should be empty