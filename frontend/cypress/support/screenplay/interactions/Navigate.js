const { HomePage } = require('../ui/HomePage')

const Navigate = {
  toHomePage: () => ({
    performAs: () => {
      cy.visit('/')
      cy.get(HomePage.productTitle).should('have.length.greaterThan', 0)
    },
  }),

  toCartPage: () => ({
    performAs: () => {
      cy.visit('/cart.html')
    },
  }),
}

module.exports = { Navigate }
