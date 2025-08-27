/// <reference types="cypress" />
import { Given, When, Then } from "cypress-cucumber-preprocessor/steps";
import printCategoriesWomanActions from "../../../../object-model/printCategoriesWoman/Actions.cy";
import printCategoriesWomanAssertions from "../../../../object-model/printCategoriesWoman/Assertions.cy";

const printCategoriesWomanAction=new printCategoriesWomanActions()
const printCategoriesWomanAssertion=new printCategoriesWomanAssertions()


Given('the user navigated to magento website', () => {
    cy.visit("/")
});

When('the user click on What\'s New page', () => {

  printCategoriesWomanAction.clickOnWhatNew()
 
});



Then('the user prints all categories in that section', () => {
  printCategoriesWomanAssertion.printAllCategMeetCondition()

  
})
