
Feature: AddWatchesToCart
  
    Scenario: verify the user can add all watches > 55 to cart
       Given The user navigated to magento website 
       When  click on Gear menue 
       And   select on watches option
       And   click on list option 
       And   select all products have the price watches > 55 and add to cart
      

       Then  The cart counter should equal the number od added watches
       
   