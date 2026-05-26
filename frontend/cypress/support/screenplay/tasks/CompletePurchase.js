const { CheckoutModal } = require('../ui/CheckoutModal')

const CompletePurchase = {
  performAs: () => {
    cy.get(CheckoutModal.purchaseButton).click()
    cy.get(CheckoutModal.successAlert).should('be.visible')

    // Evidencia: captura del mensaje de confirmación de compra exitosa
    cy.screenshot('evidencia_05_compra-exitosa', { overwrite: true })

    // Loguear los detalles de la confirmación para el reporte
    cy.get(CheckoutModal.successDetails)
      .invoke('text')
      .then((details) => {
        cy.log(`Confirmación de compra: ${details}`)
      })
  },
}

module.exports = { CompletePurchase }
