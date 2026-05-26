const { HomePage } = require('../ui/HomePage')

const AddProductToCart = {
  named: (productName) => ({
    performAs: () => {
      cy.on('window:alert', (msg) => {
        expect(msg).to.equal('Product added')
      })

      cy.contains(HomePage.productTitle, productName).click()
      cy.url().should('include', 'prod.html')

      // Evidencia: página de detalle del producto antes de agregar
      cy.screenshot(`evidencia_01_detalle-producto_${slug(productName)}`, { overwrite: true })

      cy.get('a.btn-success.btn-lg').should('be.visible').click()

      cy.visit('/')
      cy.get(HomePage.productTitle).should('have.length.greaterThan', 0)

      // Evidencia: home confirmando regreso tras agregar al carrito
      cy.screenshot(`evidencia_02_producto-agregado_${slug(productName)}`, { overwrite: true })
    },
  }),
}

function slug(text) {
  return text.replace(/\s+/g, '-').toLowerCase()
}

module.exports = { AddProductToCart }
