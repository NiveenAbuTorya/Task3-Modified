import {Given , When , Then, And  } from "cypress-cucumber-preprocessor/steps";
import addWatchesToCartActions from "../../../../object-model/AddWatchesToCart/Actions.cy";
import addWatchesToCartAssertions from "../../../../object-model/AddWatchesToCart/Assertions.cy";



const addWatchesToCartAction=new addWatchesToCartActions()
const  addWatchesToCartAssertion=new addWatchesToCartAssertions()

 let addedCount=0

Given('The user navigated to magento website',()=>{
   cy.visit("/")
})

When ('click on Gear menue',()=>{
    addWatchesToCartAction.clickOnGearMenue()
})

 
When ('select on watches option',()=>{
  
  addWatchesToCartAction.selectWatchOption()

   
})


When('click on list option',()=>{
    
    addWatchesToCartAction.clickOnListOption()
   
    
 })

 When('select all products have the price watches > 55 and add to cart',()=>{
   addWatchesToCartAction.addAllProductMoreThan55ToCart()
   })

   




Then ('The cart counter should equal the number od added watches',()=>{
  
    addWatchesToCartAssertion.checkCardCounterIsContainTrueNum()

    
})









 