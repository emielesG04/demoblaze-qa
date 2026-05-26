const { CheckoutModal } = require('../ui/CheckoutModal')

const TheConfirmation = {
  showsSuccessMessage: () => ({
    answeredBy: () => {
      cy.get(CheckoutModal.successTitle)
        .should('be.visible')
        .and('contain.text', 'Thank you for your purchase!')

      cy.get(CheckoutModal.successDetails)
        .should('be.visible')
    },
  }),

  canBeDismissed: () => ({
    answeredBy: () => {
      cy.get(CheckoutModal.confirmButton).click()
      cy.get(CheckoutModal.successAlert).should('not.exist')
    },
  }),
}

module.exports = { TheConfirmation }
