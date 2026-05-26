const Click = {
  on: (selector) => ({
    performAs: () => cy.get(selector).should('be.visible').click(),
  }),

  onText: (selector, text) => ({
    performAs: () => cy.contains(selector, text).should('be.visible').click(),
  }),
}

module.exports = { Click }
