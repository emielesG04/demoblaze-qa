// Espera a que los productos del home carguen vía AJAX
Cypress.Commands.add('waitForProducts', () => {
  cy.get('.card-title').should('have.length.greaterThan', 0)
})

// Espera a que los ítems del carrito carguen vía AJAX
Cypress.Commands.add('waitForCartItems', (minCount = 1) => {
  cy.get('#tbodyid tr').should('have.length.at.least', minCount)
})
