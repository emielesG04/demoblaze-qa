const { defineConfig } = require('cypress');
const { addCucumberPreprocessorPlugin } = require('@badeball/cypress-cucumber-preprocessor');
const { createEsbuildPlugin } = require('@badeball/cypress-cucumber-preprocessor/esbuild');
const createBundler = require('@bahmutov/cypress-esbuild-preprocessor');

module.exports = defineConfig({
  e2e: {
    baseUrl: 'https://www.demoblaze.com',
    specPattern: 'frontend/cypress/e2e/**/*.feature',
    supportFile: 'frontend/cypress/support/e2e.js',
    fixturesFolder: 'frontend/cypress/fixtures',
    videosFolder: 'frontend/cypress/videos',
    screenshotsFolder: 'frontend/cypress/screenshots',

    viewportWidth: 1280,
    viewportHeight: 720,
    video: true,
    videoCompression: 32,
    screenshotOnRunFailure: true,
    defaultCommandTimeout: 10000,
    pageLoadTimeout: 30000,
    requestTimeout: 10000,

    retries: {
      runMode: 2,
      openMode: 0,
    },

    env: {
      APP_URL: 'https://www.demoblaze.com',
    },

    async setupNodeEvents(on, config) {
      await addCucumberPreprocessorPlugin(on, config);

      on(
        'file:preprocessor',
        createBundler({
          plugins: [createEsbuildPlugin(config)],
        })
      );

      return config;
    },
  },
});
