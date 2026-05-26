require('./commands')

// ── Setup antes de cada escenario ─────────────────────────────────────────────

beforeEach(() => {
  cy.clearLocalStorage()
  setupNetworkEvidence()
})

// ── Interceptores de red: captura request + response como evidencia ───────────

function setupNetworkEvidence() {
  const apiBase = 'https://api.demoblaze.com'

  const endpoints = [
    'addtocart',
    'viewcart',
    'purchaseOrder',
    'deletecart',
  ]

  endpoints.forEach((endpoint) => {
    cy.intercept('POST', `${apiBase}/${endpoint}`, (req) => {
      const requestBody = req.body

      req.continue((res) => {
        Cypress.log({
          name:    `API ► ${endpoint}`,
          message: `HTTP ${res.statusCode}`,
          consoleProps: () => ({
            '📤 Endpoint':       `POST ${apiBase}/${endpoint}`,
            '📤 Request Body':   requestBody,
            '📥 Response Status': res.statusCode,
            '📥 Response Body':  res.body,
          }),
        })
      })
    }).as(endpoint)
  })
}

// ── Manejo de excepciones no capturadas de demoblaze ─────────────────────────

Cypress.on('uncaught:exception', (err) => {
  const knownIssues = [
    '$ is not defined',
    'Cannot read properties',
    'addToCart is not defined',
  ]
  if (knownIssues.some((msg) => err.message.includes(msg))) {
    return false
  }
})
