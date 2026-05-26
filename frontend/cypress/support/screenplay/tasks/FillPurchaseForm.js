const { CartPage }      = require('../ui/CartPage')
const { CheckoutModal } = require('../ui/CheckoutModal')
const { Fill }          = require('../interactions/Fill')

const FillPurchaseForm = {
  withData: (buyer) => ({
    performAs: (actor) => {
      cy.get(CartPage.placeOrderButton).click()
      cy.get(CheckoutModal.modal).should('be.visible')

      actor.attemptsTo(
        Fill.field(CheckoutModal.nameInput,    buyer.name),
        Fill.field(CheckoutModal.countryInput, buyer.country),
        Fill.field(CheckoutModal.cityInput,    buyer.city),
        Fill.field(CheckoutModal.cardInput,    buyer.creditCard),
        Fill.field(CheckoutModal.monthInput,   buyer.month),
        Fill.field(CheckoutModal.yearInput,    buyer.year),
      )

      // Evidencia: formulario de compra completado con datos del comprador
      cy.screenshot('evidencia_04_formulario-completado', { overwrite: true })

      cy.log(`Comprador: ${buyer.name} | ${buyer.country} | Tarjeta: ****${buyer.creditCard.slice(-4)}`)
    },
  }),
}

module.exports = { FillPurchaseForm }
