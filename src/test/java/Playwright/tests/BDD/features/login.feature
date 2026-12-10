@login
Feature: Swag labs Login

  @smoke @positive
  Scenario: Valid user login
    Given I am on the login page
    When I enter valid credentials
    Then I should be redirected to the inventory page

  @negative @invalid-login
  Scenario: Invalid user login
    Given I am on the login page
    When I enter username "standard_user" and a password "secret_sau"
    And I click in Login button
    Then The sign-in error "Epic sadface: Username and password do not match any user in this service" is displayed
