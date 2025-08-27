class addWatchesToCartAssertions {

    checkCardCounterIsContainTrueNum(){
        cy.get(".counter-number").should('be.visible').invoke('text').then((text) =>{

        const cartCounter = parseInt(text.trim(),10);

        expect(cartCounter).to.equal(addedCount)
     })

        return this;
    }
}
export default addWatchesToCartAssertions;


