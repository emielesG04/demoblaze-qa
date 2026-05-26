const { HomePage } = require('../ui/HomePage')
const { CartPage } = require('../ui/CartPage')

const ViewCart = {
  performAs: () => {
    cy.get(HomePage.navCartLink).click()
    cy.get(CartPage.table).should('be.visible')
    cy.get(CartPage.rows).should('have.length.at.least', 1)

    // Evidencia: carrito con los productos agregados
    cy.screenshot('evidencia_03_carrito-con-productos', { overwrite: true })
  },
}

module.exports = { ViewCart }
