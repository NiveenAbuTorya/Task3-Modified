class addWatchesToCartActions {

    clickOnGearMenue(){
    cy.get('li.level0' ).eq(3).click()
        return this;
    }

    selectWatchOption(){
      cy.get('#ui-id-27 > span').click({ force: true })
        return this;
    }

    clickOnListOption(){
          cy.get('#mode-list').click()
        return this;
    }

    addAllProductMoreThan55ToCart(){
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
        return this;
    }

}
export default addWatchesToCartActions;