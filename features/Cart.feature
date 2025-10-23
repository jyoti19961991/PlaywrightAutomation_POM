Feature: Cart Functionality
    Scenario: cart functionality validation
        Given the user logs in to the application with valid credentials
        When  the user adds products to the cart
        And click on cart icon
        Then the cart should display the added items
        And the cart item details should be correct
        When the user clicks on the Continue Shopping button
        Then the user should navigate to the products page
        When the user navigates back to the cart page
        And clicks on the Checkout button
        Then the user should be navigated to the checkout page