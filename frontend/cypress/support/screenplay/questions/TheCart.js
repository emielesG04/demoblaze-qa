const { CartPage } = require('../ui/CartPage')

const TheCart = {
  containsProduct: (productName) => ({
    answeredBy: () => {
      cy.get(CartPage.table).should('contain.text', productName)
    },
  }),

  hasItemCount: (count) => ({
    answeredBy: () => {
      cy.get(CartPage.rows).should('have.length', count)
    },
  }),

  showsTotalGreaterThan: (amount) => ({
    answeredBy: () => {
      cy.get(CartPage.totalPrice)
        .invoke('text')
        .then((text) => {
          expect(parseFloat(text)).to.be.greaterThan(amount)
        })
    },
  }),
}

module.exports = { TheCart }
