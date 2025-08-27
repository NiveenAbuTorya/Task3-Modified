class printCategoriesWomanActions {

    clickOnWhatNew(){
         cy.contains("span","What's New").click()
   
        return this;
    }
}


export default printCategoriesWomanActions;