import {Given , When , Then, And  } from "cypress-cucumber-preprocessor/steps";

 let addedCount=0

Given('The user navigated to magento website',()=>{
   cy.visit("/")
})

When ('click on Gear menue',()=>{
    cy.get('li.level0' ).eq(3).click()
})

 
When ('select on watches option',()=>{
  
  cy.get('#ui-id-27 > span').click({ force: true })

   // cy.get('[name^=shopveg]').trigger('click')
   // cy.get('#ui-id-27').trigger('mouseover').click({ force: true })
    //cy.get(".level1").contains("Watches").trigger('mouseover').click({ force: true })

})


When('click on list option',()=>{
    
    cy.get('#mode-list').click()
   
    
 })

 When('select all products have the price watches > 55 and add to cart',()=>{
    
   addedCount=0
   cy.get("li.product-item").each(($Product)=>{

    cy.wrap($Product).find('span.price').invoke('text').then((priceText)=>{

        const price= parseFloat(priceText.replace('$','').trim())
        if (price >= 55 ){

            addedCount++
            cy.wrap($Product).find('button.action.tocart.primary').click({force:true}) 
            
        }
            
    })
   })
   })

   




Then ('The cart counter should equal the number od added watches',()=>{
  
     cy.get(".counter-number").should('be.visible').invoke('text').then((text) =>{

        const cartCounter = parseInt(text.trim(),10);

        expect(cartCounter).to.equal(addedCount)
     })

    
})

// Then ('A message appears indicating that the addition to the cart was successful',()=>{
//     cy.get(".message-success").should('contain' ,'You added Didi Sport Watch to your ').and('be.visible')


    
// })









