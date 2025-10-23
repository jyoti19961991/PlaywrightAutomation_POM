Feature: Swag Labs Login
Scenario: User can login with valid credentials
    Given I navigate to the login page
    And I validate the login page UI
    When I enter valid username and password
    Then I click the login button
   
  