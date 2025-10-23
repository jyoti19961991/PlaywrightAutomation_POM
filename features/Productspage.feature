Feature: Products page feature
Scenario: Products page UI validation
    Given User is logged in and on Products page
    When Header section should be visible
    Then Product list should be visible
    Then First product details should be visible
    Then Add to cart button validation
    Then Filter option should be visible and working
  
   