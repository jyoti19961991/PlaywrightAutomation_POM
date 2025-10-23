Feature: Checkout Overview page functionality
    Scenario: User can login with valid credentials
        Given User is logged in and on Products page and clicks on the Checkout button, Navigate to checkoutoverview page
        When Verify that user is on Checkout: Overview page
        Then Verify checkoutoverview page UI validation
        Then Click on finishbutton to place the order