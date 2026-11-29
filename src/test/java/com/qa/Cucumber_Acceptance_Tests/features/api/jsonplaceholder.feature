@api
Feature: JSONPlaceholder posts API
  As an API client
  I want to query and create posts
  So that I can verify REST responses without a browser

  Scenario: Get an existing post
    Given the JSONPlaceholder API is available at "https://jsonplaceholder.typicode.com"
    When I send a GET request to "/posts/1"
    Then the response status code should be 200
    And the response body should contain "userId" with value 1
    And the response body should contain "id" with value 1

#  Scenario: Create a new post
#    Given the JSONPlaceholder API is available at "https://jsonplaceholder.typicode.com"
#    When I send a POST request to "/posts" with:
#      | title  | Cucumber API example |
#      | body   | Hello from Cucumber  |
#      | userId | 1                    |
#    Then the response status code should be 201
#    And the response body should contain "title" with value "Cucumber API example"
#    And the response body should contain "body" with value "Hello from Cucumber"
