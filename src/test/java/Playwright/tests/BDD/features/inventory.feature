@inventory
Feature: Swag Labs Inventory

  @smoke @positive
  Scenario: Display catalog and product information
    Given I am on the login page
    When I enter valid credentials
    Then I should be redirected to the inventory page
    And the inventory page header should display the logo, menu button and cart link
    And the product catalog should display 6 products
    And each product should show a name, description, price, image and an "Add to cart" button
    And the sort option "Name (A to Z)" should be selected by default
    And the cart badge should not be visible

  @positive @data
  Scenario: Display informations of all products correctly
    Given I am on the login page
    When I enter valid credentials
    Then I should be redirected to the inventory page
    And each product should display the expected name, description, price, image and an "Add to cart" button

  @positive @sort @ascending
  Scenario: Products are displayed sorted by name (A to Z)
    Given I am on the login page
    When I enter valid credentials
    Then I should be redirected to the inventory page
    And the sort option "Name (A to Z)" should be selected by default
    And the product names should be sorted in ascending order

  @positive @sort @descending
  Scenario: Products are displayed sorted by name (Z to A)
    Given I am on the login page
    When I enter valid credentials
    Then I should be redirected to the inventory page
    And the sort option "Name (Z to A)" should be selected
    And the product names should be sorted in descending order

  @positive @sort @ascending @prices
  Scenario: Products are displayed sorted by Price (low to high)
    Given I am on the login page
    When I enter valid credentials
    Then I should be redirected to the inventory page
    And the sort option "Price (low to high)" should be selected
    And the product prices should be sorted in ascending order

  @positive @sort @descending @prices
  Scenario: Products are displayed sorted by Price (high to tow)
    Given I am on the login page
    When I enter valid credentials
    Then I should be redirected to the inventory page
    And the sort option "Price (high to low)" should be selected
    And the product prices should be sorted in descending order

  @positive @footer
  Scenario: Footer - persistence of copy
    Given I am on the login page
    When I enter valid credentials
    Then I should be redirected to the inventory page
    And The footer copy should display the exact text "© 2026 Sauce Labs. All Rights Reserved. Terms of Service | Privacy Policy"

  @positive @footer @social1
  Scenario: Footer - persistence of social media
    Given I am on the login page
    When I enter valid credentials
    Then I should be redirected to the inventory page
    And each social link should have to the exact text

  @positive @footer @social2
  Scenario: Footer - persistence of social media pages
    Given I am on the login page
    When I enter valid credentials
    Then I should be redirected to the inventory page
    And each social link should redirect to the exact page

  @positive @details
  Scenario: Details of each product
    Given I am on the login page
    When I enter valid credentials
    Then I should be redirected to the inventory page
    And each product should display the expected details name, description, price, image and "Add to cart" button