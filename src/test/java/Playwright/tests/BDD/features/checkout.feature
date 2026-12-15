@checkout @smoke @e2e @positive
Feature: Swag Labs Checkout
  As an authenticated user with products in the cart
  I want to enter my information and complete the checkout process
  So that I can review my order and place the purchase successfully

  @checkout1
  Scenario: Add any product and navigate to checkout page
    Given I am on the login page
    When I enter valid credentials
    Then I should be redirected to the inventory page
    And I add any product from the inventory page
    Then The cart badge account should be incremented
    And I click on the cart link
    Then I should be redirected to the cart page
    And The cart should be contain the product already added
    And I click on "Checkout" button
    Then I should be redirected to Checkout Page (step 1)

  @checkout2
  Scenario: Add multiple products and navigate to checkout page
    Given I am on the login page
    When I enter valid credentials
    Then I should be redirected to the inventory page
    And I add multiple products from the inventory page
    Then The cart badge account should be equal to number of products added
    And I click on the cart link
    Then I should be redirected to the cart page
    And The cart should be contain the products already added
    And I click on "Checkout" button
    Then I should be redirected to Checkout Page (step 1)

  @checkout3
  Scenario: Continue to Step 2 (Checkout: Overview)
    Given I am on the login page
    When I enter valid credentials
    Then I should be redirected to the inventory page
    And I add multiple products from the inventory page
    Then The cart badge account should be equal to number of products added
    And I click on the cart link
    Then I should be redirected to the cart page
    And The cart should be contain the products already added
    And I click on "Checkout" button
    Then I should be redirected to Checkout Page (step 1)
    And I enter First Name "John"
    And I enter Last Name "Doe"
    And I enter Zip/Postal Code "10001"
    And I click on "Continue" button
    Then I should be redirected to Checkout Overview Page (step 2)

  @complete
  Scenario: Checkout Complete
    Given I am on the login page
    When I enter valid credentials
    Then I should be redirected to the inventory page
    And I add multiple products from the inventory page
    Then The cart badge account should be equal to number of products added
    And I click on the cart link
    Then I should be redirected to the cart page
    And The cart should be contain the products already added
    And I click on "Checkout" button
    Then I should be redirected to Checkout Page (step 1)
    And I enter First Name "John"
    And I enter Last Name "Doe"
    And I enter Zip/Postal Code "10001"
    And I click on "Continue" button
    Then I should be redirected to Checkout Overview Page (step 2)
    And I click on "Finish" button
    Then I should be redirected to Checkout Complete Page (step 3)
    And The order confirmation "Thank you for your order!" should be displayed

  @negative @validation @required @firstName
  Scenario: Checkout - Information : Required First Name
    Given I am on the login page
    When I enter valid credentials
    Then I should be redirected to the inventory page
    And I add multiple products from the inventory page
    Then The cart badge account should be equal to number of products added
    And I click on the cart link
    Then I should be redirected to the cart page
    And The cart should be contain the products already added
    And I click on "Checkout" button
    Then I should be redirected to Checkout Page (step 1)
    And I enter First Name ""
    And I enter Last Name "Doe"
    And I enter Zip/Postal Code "10001"
    And I click on "Continue" button
    Then The information error message "Error: First Name is required" is displayed