const { generate } = require('multiple-cucumber-html-reporter')
const path = require('path')

generate({
  jsonDir:    path.join(__dirname, '../../reports/frontend'),
  reportPath: path.join(__dirname, '../../reports/frontend/html'),

  metadata: {
    browser:  { name: 'chrome', version: 'latest' },
    device:   'Local Machine',
    platform: { name: 'macOS', version: 'Sequoia' },
  },

  customData: {
    title: 'Demoblaze — E2E Test Report',
    data: [
      { label: 'Project',   value: 'Demoblaze Frontend Tests' },
      { label: 'Release',   value: '1.0.0' },
      { label: 'URL',       value: 'https://www.demoblaze.com' },
      { label: 'Framework', value: 'Cypress 13 + Cucumber' },
      { label: 'Pattern',   value: 'Screenplay' },
    ],
  },
})

console.log('Report generado en: reports/frontend/html/index.html')
