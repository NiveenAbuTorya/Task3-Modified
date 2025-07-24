/// <reference types="cypress" />
import { Given, When, Then } from "cypress-cucumber-preprocessor/steps";

Given('the user navigated to magento website', () => {
    cy.visit("/")
});

When('the user click on What\'s New page', () => {
  cy.contains("span","What's New").click()
});



Then('the user prints all categories in that section', () => {

  cy.wait(4000)
  

cy.get('div.categories-menu strong').next('ul.items').first().then(($Categories) =>{
     for (let i = 0; i <$Categories.length; i++) {
        cy.wrap($Categories[i]).invoke('text').then((CategoriesName)=>{
            cy.log(CategoriesName)
            
  })  
}
})
})
