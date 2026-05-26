const TakeScreenshot = {
  named: (label) => ({
    performAs: () => {
      cy.screenshot(label, { overwrite: true })
    },
  }),
}

module.exports = { TakeScreenshot }
