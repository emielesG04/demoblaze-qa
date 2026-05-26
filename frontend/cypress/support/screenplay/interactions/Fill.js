const Fill = {
  field: (selector, value) => ({
    performAs: () => cy.get(selector).should('be.visible').clear().type(value),
  }),
}

module.exports = { Fill }
