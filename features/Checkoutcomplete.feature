Feature: Checkoutcomplete page functionality
    Scenario: User can login with valid credentials
        Given Login to the application and navigate to Checkout page
        When Click on finishbutton and navigate to Checkoutcomplete page 
        Then Verify that user is on Checkout: Complete page
        Then Verify the message "THANK YOU FOR YOUR ORDER"