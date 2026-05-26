const WaitFor = {
  visible: (selector) => ({
    performAs: () => cy.get(selector).should('be.visible'),
  }),

  text: (selector, text) => ({
    performAs: () => cy.get(selector).should('contain.text', text),
  }),

  productsLoaded: () => ({
    performAs: () => cy.get('.card-title').should('have.length.greaterThan', 0),
  }),

  cartItemsLoaded: (minCount = 1) => ({
    performAs: () => cy.get('#tbodyid tr').should('have.length.at.least', minCount),
  }),
}

module.exports = { WaitFor }
