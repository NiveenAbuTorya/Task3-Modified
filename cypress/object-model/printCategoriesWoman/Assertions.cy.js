class printCategoriesWomanAssertions {

    printAllCategMeetCondition(){
        cy.wait(4000)
  

   cy.get('div.categories-menu strong').next('ul.items').first().then(($Categories) =>{
     for (let i = 0; i <$Categories.length; i++) {
        cy.wrap($Categories[i]).invoke('text').then((CategoriesName)=>{
            cy.log(CategoriesName)
            
  })  
}
})
        return this;
    }
}


export default printCategoriesWomanAssertions;