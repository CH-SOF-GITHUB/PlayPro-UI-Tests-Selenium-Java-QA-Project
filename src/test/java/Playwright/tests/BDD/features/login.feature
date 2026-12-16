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

  @negative @outline
  Scenario Outline: Invalid user login with various credentials
    Given I am on the login page
    When I enter username "<username>" and a password "<password>"
    And I click in Login button
    Then The sign-in error "<error_msg>" is displayed

    Examples:
      | username        | password     | error_msg                                                                 |
      | unknown_user    | secret_sauce | Epic sadface: Username and password do not match any user in this service |
      | standard_user   | secret_sau   | Epic sadface: Username and password do not match any user in this service |
      | locked_out_user | secret_sauce | Epic sadface: Sorry, this user has been locked out.                       |
      |                 |              | Epic sadface: Username is required                                        |
      | standard_user   |              | Epic sadface: Password is required                                        |
      |                 | secret_sauce | Epic sadface: Username is required                                        |

  @ui @logo
  Scenario: Swag Labs logo is displayed
    Given I am on the login page
    Then The logo "Swag Labs" should be visible

  @ui @list
  Scenario: Swag Labs accepted username and password are displayed
    Given I am on the login page
    Then List of accepted username should be visible
    And List of accepted username should have a correct title
    And List of accepted password should be visible
    And List of accepted password should have a correct title